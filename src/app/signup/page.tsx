import { SignUpForm } from '@/components/auth/SignUpForm';
import { GraduationCap } from 'lucide-react';

export default function SignUpPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <GraduationCap className="h-12 w-12 text-primary" />
        </div>
        <h1 className="text-3xl font-bold text-center mb-2 text-foreground">Create your Account</h1>
        <p className="text-center text-muted-foreground mb-8">Join CourseAI and discover courses tailored for you.</p>
        <SignUpForm />
      </div>
    </main>
  );
}
