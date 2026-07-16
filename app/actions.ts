'use server'

/**
 * Server actions for JR Visuals.
 *
 * Storage is prepared for Supabase but not yet connected. Once the Supabase
 * integration is added, uncomment the client usage below and the data will be
 * persisted to the `bookings` and `contact_messages` tables (see
 * `supabase/schema.sql`).
 */

// import { createClient } from '@supabase/supabase-js'
//
// function getSupabase() {
//   return createClient(
//     process.env.NEXT_PUBLIC_SUPABASE_URL!,
//     process.env.SUPABASE_SERVICE_ROLE_KEY!,
//   )
// }

export interface BookingInput {
  firstName: string
  lastName: string
  email: string
  phone: string
  instagram?: string
  club: string
  opponent: string
  location: string
  date: string
  kickoff: string
  packageChoice: string
  message?: string
}

export interface ActionResult {
  success: boolean
  error?: string
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function submitBooking(input: BookingInput): Promise<ActionResult> {
  // Basic server-side validation
  if (!input.firstName?.trim() || !input.lastName?.trim()) {
    return { success: false, error: 'Bitte gib deinen Vor- und Nachnamen an.' }
  }
  if (!isValidEmail(input.email ?? '')) {
    return { success: false, error: 'Bitte gib eine gültige E-Mail-Adresse an.' }
  }
  if (!input.packageChoice) {
    return { success: false, error: 'Bitte wähle ein Paket aus.' }
  }

  try {
    // --- Supabase persistence (enable once the integration is connected) ---
    // const supabase = getSupabase()
    // const { error } = await supabase.from('bookings').insert({
    //   first_name: input.firstName,
    //   last_name: input.lastName,
    //   email: input.email,
    //   phone: input.phone,
    //   instagram: input.instagram,
    //   club: input.club,
    //   opponent: input.opponent,
    //   location: input.location,
    //   match_date: input.date,
    //   kickoff: input.kickoff,
    //   package: input.packageChoice,
    //   message: input.message,
    // })
    // if (error) throw error

    console.log('[v0] New booking request:', input)
    return { success: true }
  } catch (err) {
    console.log('[v0] Booking submission failed:', (err as Error).message)
    return { success: false, error: 'Etwas ist schiefgelaufen. Bitte versuche es später erneut.' }
  }
}

export interface ContactInput {
  name: string
  email: string
  message: string
}

export async function submitContact(input: ContactInput): Promise<ActionResult> {
  if (!input.name?.trim()) {
    return { success: false, error: 'Bitte gib deinen Namen an.' }
  }
  if (!isValidEmail(input.email ?? '')) {
    return { success: false, error: 'Bitte gib eine gültige E-Mail-Adresse an.' }
  }
  if (!input.message?.trim()) {
    return { success: false, error: 'Bitte schreibe eine Nachricht.' }
  }

  try {
    // const supabase = getSupabase()
    // const { error } = await supabase.from('contact_messages').insert({
    //   name: input.name,
    //   email: input.email,
    //   message: input.message,
    // })
    // if (error) throw error

    console.log('[v0] New contact message:', input)
    return { success: true }
  } catch (err) {
    console.log('[v0] Contact submission failed:', (err as Error).message)
    return { success: false, error: 'Etwas ist schiefgelaufen. Bitte versuche es später erneut.' }
  }
}
