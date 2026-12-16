import { redirect } from 'next/navigation'
import { signIn } from '../../lib/auth'
import { auth } from '../../lib/auth'
import { Button } from 'glisse'

const LoginButton = ({ provider }) => {
  return (
    <form
      action={async () => {
        'use server'
        await signIn(provider, { redirectTo: '/items' })
      }}
    >
      <Button className="w-full my-2">
        <button className='text-xl cursor-pointer'>Sign in with {provider}</button>
      </Button>
    </form>
  )
}

export default async function LoginPage() {
  let session = await auth()
  let user = session?.user
  
  if (user) return redirect('/items')

  return (
    <div className="min-h-screen flex justify-center items-start md:items-center p-8">
      <div className="w-full max-w-sm font-bold">
        <p className="text-2xl text-center mb-2">Login</p>
        {['mailru', 'github', 'google'].map((provider, i) => (
          <LoginButton key={i} provider={provider} />
        ))}
      </div>
    </div>
  )
}