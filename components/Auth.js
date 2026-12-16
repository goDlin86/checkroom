import Link from 'next/link'
import { auth, signOut } from '../lib/auth'
import { LogIn, LogOut } from 'lucide-react'
import { Button } from 'glisse'

export async function Auth() {
  let session = await auth()
  let user = session?.user

  if (!user) return <Link className="btn" href="/login"><LogIn /></Link>

  return (
    <form
      action={async () => {
        'use server'
        await signOut()
      }}
    >
      <Button type="submit" icon={<LogOut />} />
    </form>
  )
}