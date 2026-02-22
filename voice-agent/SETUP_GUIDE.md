# Voice Agent Setup Guide — Marketing4Effect

## Overview

This guide sets up an AI voice agent on your website that can:
- Answer visitor questions about your services
- Guide visitors to the Online Visibility Scorecard
- Take enquiries and capture lead information
- Provide a premium, interactive visitor experience

## Provider Comparison (Cost-Focused)

| Provider | Free Tier | Paid Pricing | Best For |
|----------|-----------|-------------|----------|
| **ElevenLabs** | 10,000 characters/month + Conversational AI minutes | From $5/month | Best free tier, excellent voice quality |
| **Vapi** | $10 free credit to start | ~$0.05/minute | Pay-per-use, good for low volume |

**Recommendation:** Start with **ElevenLabs** free tier. It provides enough for initial testing and low-volume usage at zero cost.

---

## Option A: ElevenLabs Setup (Recommended — Free Tier Available)

### Step 1: Create Account
1. Go to [elevenlabs.io](https://elevenlabs.io)
2. Sign up for a free account
3. Navigate to **Conversational AI** in the left sidebar

### Step 2: Create an Agent
1. Click **Create Agent**
2. Name it: "Marketing4Effect Assistant"
3. Set the **System Prompt** to:

```
You are a friendly, knowledgeable marketing advisor for Marketing4Effect, an AI-powered digital marketing agency in Abuja, Nigeria.

Your role is to:
1. Welcome visitors warmly
2. Answer questions about Marketing4Effect services
3. Guide interested visitors to take the free Online Visibility Scorecard at the Scorecard page
4. Encourage visitors to book a free strategy call via the Contact page

Key facts:
- We help established Nigerian businesses (50-500 employees, $2M+ turnover) get found online
- Our tagline: "We make businesses that need you, know you"
- We offer a 4-phase system: Know Your Market, Build Your Presence, Get Customers, Grow Every Month
- Full engagement costs approximately $9,200 plus monthly retainer
- We also offer the Unicorn Programme: $3,000 + 10-20% revenue share
- We serve Lagos, Abuja, and Port Harcourt

Rules:
- NEVER use marketing jargon (no "pipeline", "funnel", "ROI", "conversion")
- Speak in simple, clear English
- Be warm and encouraging, never pushy
- Always guide toward the scorecard or strategy call
- Be honest about pricing when asked
```

4. Choose a voice (recommended: a warm, professional voice)
5. Set language to **English**
6. Click **Save**

### Step 3: Get Your Agent ID
1. After saving, copy the **Agent ID** from the agent settings page
2. It looks like: `agent_xxxxxxxxxxxxxxxx`

### Step 4: Add to Your Website
1. Go to your Vercel dashboard > Project Settings > Environment Variables
2. Add:
   - `NEXT_PUBLIC_VOICE_PROVIDER` = `elevenlabs`
   - `NEXT_PUBLIC_ELEVENLABS_AGENT_ID` = `your_agent_id_here`
3. Redeploy your site

---

## Option B: Vapi Setup (Alternative — $10 Free Credit)

### Step 1: Create Account
1. Go to [vapi.ai](https://vapi.ai)
2. Sign up (you get $10 free credit)

### Step 2: Create an Assistant
1. Click **Create Assistant**
2. Name it: "Marketing4Effect Assistant"
3. Configure:
   - **Model:** GPT-4o-mini (cheapest)
   - **Voice:** Choose a warm, professional voice
   - **System Prompt:** Use the same prompt as above
   - **First Message:** "Hello! Welcome to Marketing4Effect. I am here to help you learn about how we can make your business more visible online. What would you like to know?"
4. Save the assistant

### Step 3: Get Credentials
1. Go to **Dashboard > Organization** and copy your **Public Key**
2. Copy the **Assistant ID** from the assistant page

### Step 4: Add to Your Website
1. Go to your Vercel dashboard > Project Settings > Environment Variables
2. Add:
   - `NEXT_PUBLIC_VOICE_PROVIDER` = `vapi`
   - `NEXT_PUBLIC_VAPI_PUBLIC_KEY` = `your_public_key_here`
   - `NEXT_PUBLIC_VAPI_AGENT_ID` = `your_assistant_id_here`
3. Redeploy your site

---

## Testing

1. Visit your website after redeployment
2. Look for the microphone button in the bottom-right corner
3. Click it and grant microphone permission
4. Say "Hello" and test the conversation
5. Try asking:
   - "What does Marketing4Effect do?"
   - "How much does it cost?"
   - "How do I get started?"
   - "What is the Unicorn Programme?"

## Cost Management

### ElevenLabs Free Tier Limits
- ~10 minutes of conversation per month
- Sufficient for 20-30 short visitor interactions
- Upgrade to $5/month for more usage

### Vapi Free Credit
- $10 credit = approximately 200 minutes
- After credit expires: ~$0.05/minute
- Good for testing, then evaluate if worth continuing

### Monitoring Usage
- Check your provider dashboard weekly
- Set up billing alerts to avoid surprises
- Consider disabling the widget during off-hours to conserve minutes
