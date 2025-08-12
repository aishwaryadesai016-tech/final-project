import { RecommendedCourses } from "@/components/dashboard/RecommendedCourses";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">For You</h2>
        <p className="text-muted-foreground">
          Courses recommended by AI based on your interests and learning history.
        </p>
      </div>
      <RecommendedCourses />
    </div>
  );
}
