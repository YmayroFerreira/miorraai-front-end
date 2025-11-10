import { LoginForm } from '@/components/auth/LoginForm'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Login | Sua Aplicação',
  description: 'Entre na sua conta',
}

export default function LoginPage() {
  return <LoginForm />
}