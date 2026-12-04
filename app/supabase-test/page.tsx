
import { createClient } from '../lib/supabase/server'

export default async function SupabaseTest() {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('test')
    .select('*')

  return (
    <main style={{ padding: '40px' }}>
      <h1>Supabase Connection Test</h1>

      {error ? (
        <p>Connection response: {error.message}</p>
      ) : (
        <p>Supabase responded successfully!</p>
      )}
    </main>
  )
}
 