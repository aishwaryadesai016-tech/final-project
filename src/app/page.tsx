import { LoginForm } from '@/components/auth/LoginForm';
import { GraduationCap } from 'lucide-react';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <GraduationCap className="h-12 w-12 text-primary" />
        </div>
        <h1 className="text-3xl font-bold text-center mb-2 text-foreground">Welcome to E-learning Recommendation system</h1>
        <p className="text-center text-muted-foreground mb-8">Your personalized learning journey starts here.</p>
        <LoginForm />
      </div>
    </main>
  );
}
