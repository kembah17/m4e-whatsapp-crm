// ============================================================
// Image Validator for OCR Import
//
// Server-side validation of images before sending to AI OCR.
// Checks file size, estimated resolution, format, and
// calculates a quality score to reject or warn on poor images.
// ============================================================

// ── Interfaces ──────────────────────────────────────────────

export interface ImageValidationResult {
  valid: boolean;
  warnings: string[];
  errors: string[];
  metadata: {
    estimatedWidth: number;
    estimatedHeight: number;
    fileSizeKB: number;
    format: string;
    qualityScore: number; // 0-100
  };
}

// ── Constants ───────────────────────────────────────────────

const SUPPORTED_MIME_TYPES = new Set([
  'image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp',
  'image/bmp', 'image/tiff', 'image/heic', 'image/heif',
  'image/avif', 'image/svg+xml', 'image/x-icon',
]);

/** Maximum file size in bytes (20MB) */
const MAX_FILE_SIZE = 20 * 1024 * 1024;
/** Warning threshold in bytes (10MB) */
const WARN_FILE_SIZE = 10 * 1024 * 1024;
/** Minimum file size in bytes (10KB) */
const MIN_FILE_SIZE = 10 * 1024;
/** Minimum recommended resolution */
const MIN_RESOLUTION = 500;

/**
 * Average bytes-per-pixel ratios for estimating resolution from file size.
 * These are rough estimates based on typical compression ratios.
 */
const BYTES_PER_PIXEL_ESTIMATES: Record<string, number> = {
  'image/jpeg': 0.3,
  'image/jpg': 0.3,
  'image/png': 1.0,
  'image/webp': 0.25,
  'image/gif': 0.5,
  'image/bmp': 3.0,
  'image/tiff': 2.5,
  'image/heic': 0.2,
  'image/heif': 0.2,
  'image/avif': 0.15,
  'image/svg+xml': 0.01, // SVG is vector, size doesn't correlate to resolution
  'image/x-icon': 1.0,
};

// ── Main Validation Function ────────────────────────────────

/**
 * Validate an image for OCR processing.
 * Checks file size, format, estimated resolution, and calculates quality score.
 *
 * @param base64 - The base64-encoded image data (without data URL prefix)
 * @param mimeType - The MIME type of the image
 * @returns Validation result with errors, warnings, and metadata
 */
export function validateImageForOCR(base64: string, mimeType: string): ImageValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Calculate actual file size from base64
  // Base64 encodes 3 bytes into 4 characters, with possible padding
  const paddingChars = (base64.match(/=+$/) || [''])[0].length;
  const fileSizeBytes = Math.floor((base64.length * 3) / 4) - paddingChars;
  const fileSizeKB = Math.round(fileSizeBytes / 1024);

  // Normalize mime type
  const normalizedMime = mimeType.toLowerCase().trim();
  const format = normalizedMime.replace('image/', '').toUpperCase();

  // ── Check 1: File size upper bound ────────────────────────
  if (fileSizeBytes > MAX_FILE_SIZE) {
    errors.push(
      `Image is too large (${(fileSizeBytes / (1024 * 1024)).toFixed(1)}MB). ` +
      `Maximum allowed: 20MB. Please compress or resize the image.`
    );
  } else if (fileSizeBytes > WARN_FILE_SIZE) {
    warnings.push(
      `Image is large (${(fileSizeBytes / (1024 * 1024)).toFixed(1)}MB). ` +
      `Processing may be slower. Consider compressing for faster results.`
    );
  }

  // ── Check 2: File size lower bound ────────────────────────
  if (fileSizeBytes < MIN_FILE_SIZE) {
    errors.push(
      `Image is too small (${fileSizeKB}KB). ` +
      `Minimum: 10KB. The image may be corrupt or empty.`
    );
  }

  // ── Check 3: Format check ─────────────────────────────────
  const isSupported = SUPPORTED_MIME_TYPES.has(normalizedMime) ||
    normalizedMime.startsWith('image/');
  if (!isSupported) {
    errors.push(
      `Unsupported image format: ${mimeType}. ` +
      `Supported formats: JPEG, PNG, GIF, WebP, BMP, TIFF, HEIC, HEIF, AVIF.`
    );
  }

  // ── Check 4: Estimate resolution ──────────────────────────
  const bytesPerPixel = BYTES_PER_PIXEL_ESTIMATES[normalizedMime] ?? 0.5;
  const estimatedTotalPixels = fileSizeBytes / bytesPerPixel;
  // Assume roughly square aspect ratio for estimation
  const estimatedDimension = Math.round(Math.sqrt(estimatedTotalPixels));
  // Use 4:3 aspect ratio as more realistic estimate
  const estimatedWidth = Math.round(estimatedDimension * 1.15);
  const estimatedHeight = Math.round(estimatedDimension * 0.87);

  if (estimatedWidth < MIN_RESOLUTION && estimatedHeight < MIN_RESOLUTION) {
    warnings.push(
      `Image resolution appears low (estimated ~${estimatedWidth}x${estimatedHeight}). ` +
      `For best OCR results, use images at least 500x500 pixels. ` +
      `Text may be difficult to read.`
    );
  }

  // ── Check 5: Quality score ────────────────────────────────
  let qualityScore = 50; // Start at neutral

  // Size scoring (0-30 points)
  if (fileSizeBytes >= 100 * 1024 && fileSizeBytes <= 5 * 1024 * 1024) {
    // Sweet spot: 100KB - 5MB
    qualityScore += 30;
  } else if (fileSizeBytes >= 50 * 1024 && fileSizeBytes <= 10 * 1024 * 1024) {
    qualityScore += 20;
  } else if (fileSizeBytes >= MIN_FILE_SIZE) {
    qualityScore += 10;
  } else {
    qualityScore -= 20;
  }

  // Resolution scoring (0-30 points)
  if (estimatedWidth >= 1000) {
    qualityScore += 30;
  } else if (estimatedWidth >= 500) {
    qualityScore += 20;
  } else if (estimatedWidth >= 300) {
    qualityScore += 10;
  } else {
    qualityScore -= 10;
  }

  // Format scoring (0-10 points) — some formats are better for OCR
  const goodFormats = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/tiff'];
  if (goodFormats.includes(normalizedMime)) {
    qualityScore += 10;
  } else if (normalizedMime === 'image/gif') {
    qualityScore += 5; // GIF is okay but limited colors
  }
  // SVG gets no bonus — it's vector, not a photo

  // Clamp to 0-100
  qualityScore = Math.max(0, Math.min(100, qualityScore));

  // Quality score thresholds
  if (qualityScore < 20) {
    errors.push(
      `Image quality score is very low (${qualityScore}/100). ` +
      `The image is unlikely to produce good OCR results. ` +
      `Please use a clearer, higher-resolution photo.`
    );
  } else if (qualityScore < 40) {
    warnings.push(
      `Image quality score is low (${qualityScore}/100). ` +
      `OCR results may be inaccurate. Consider retaking the photo with better lighting.`
    );
  }

  return {
    valid: errors.length === 0,
    warnings,
    errors,
    metadata: {
      estimatedWidth,
      estimatedHeight,
      fileSizeKB,
      format,
      qualityScore,
    },
  };
}
