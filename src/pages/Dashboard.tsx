import { useUser } from "@/context/UserContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { BookOpen, FileText, MessageSquare, TrendingUp } from "lucide-react";

export default function Dashboard() {
  const { user } = useUser();

  const stats = [
    {
      title: "Enrolled Courses",
      value: "6",
      icon: BookOpen,
      description: "Active this semester",
      color: "text-primary",
    },
    {
      title: "Current GPA",
      value: user?.gpa?.toFixed(2) || "0.00",
      icon: TrendingUp,
      description: "Outstanding performance",
      color: "text-success",
    },
    {
      title: "Assignments",
      value: "3",
      icon: FileText,
      description: "Pending submissions",
      color: "text-warning",
    },
    {
      title: "Messages",
      value: "12",
      icon: MessageSquare,
      description: "Unread notifications",
      color: "text-destructive",
    },
  ];

  const recentCourses = [
    { id: 1, name: "Data Structures", code: "CS201", progress: 75 },
    { id: 2, name: "Web Development", code: "CS305", progress: 60 },
    { id: 3, name: "Database Systems", code: "CS401", progress: 85 },
  ];

  const announcements = [
    {
      id: 1,
      title: "Mid-term Exams Schedule Released",
      date: "2 days ago",
      priority: "high",
    },
    {
      id: 2,
      title: "New Course Materials Available",
      date: "5 days ago",
      priority: "medium",
    },
    {
      id: 3,
      title: "Campus Library Hours Extended",
      date: "1 week ago",
      priority: "low",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-muted-foreground">
          Here's what's happening with your courses today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="shadow-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Courses */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Course Progress</CardTitle>
            <CardDescription>Your current semester courses</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentCourses.map((course) => (
              <div key={course.id} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{course.name}</span>
                  <span className="text-muted-foreground">{course.code}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Progress value={course.progress} className="flex-1" />
                  <span className="text-sm font-medium">{course.progress}%</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Announcements */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Recent Announcements</CardTitle>
            <CardDescription>Stay updated with latest news</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {announcements.map((announcement) => (
              <div
                key={announcement.id}
                className="flex items-start justify-between border-b pb-4 last:border-0 last:pb-0"
              >
                <div className="space-y-1">
                  <p className="text-sm font-medium">{announcement.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {announcement.date}
                  </p>
                </div>
                <Badge
                  variant={
                    announcement.priority === "high"
                      ? "destructive"
                      : announcement.priority === "medium"
                      ? "default"
                      : "secondary"
                  }
                >
                  {announcement.priority}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
