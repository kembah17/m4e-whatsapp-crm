/**
 * Platform Test Phase Configuration
 * 
 * During the test phase, ALL accounts receive Professional-tier access
 * regardless of their subscription status. This enables full feature
 * testing during the beta period.
 * 
 * Set PLATFORM_TEST_PHASE_UNTIL env var to an ISO date string to activate.
 * Remove or set to a past date to deactivate.
 */

const TEST_PHASE_TIER = 'professional' as const

export function isTestPhaseActive(): boolean {
  const until = process.env.PLATFORM_TEST_PHASE_UNTIL
  if (!until) return false

  try {
    const endDate = new Date(until)
    return endDate > new Date()
  } catch {
    return false
  }
}

export function getTestPhaseEndDate(): Date | null {
  const until = process.env.PLATFORM_TEST_PHASE_UNTIL
  if (!until) return null

  try {
    const endDate = new Date(until)
    return endDate > new Date() ? endDate : null
  } catch {
    return null
  }
}

export function getTestPhaseTier() {
  return TEST_PHASE_TIER
}

export function getTestPhaseTrialEnd(): string {
  const until = process.env.PLATFORM_TEST_PHASE_UNTIL
  if (until) {
    try {
      return new Date(until).toISOString()
    } catch {
      // fall through
    }
  }
  // Default: Feb 14, 2027
  return '2027-02-14T23:59:59.000Z'
}
