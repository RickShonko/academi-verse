import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, GraduationCap, BookOpen, TrendingUp } from "lucide-react";

const stats = [
  {
    title: "Total Students",
    value: "1,234",
    change: "+12%",
    icon: GraduationCap,
    color: "text-primary",
  },
  {
    title: "Total Lecturers",
    value: "78",
    change: "+3%",
    icon: Users,
    color: "text-success",
  },
  {
    title: "Active Courses",
    value: "156",
    change: "+8%",
    icon: BookOpen,
    color: "text-warning",
  },
  {
    title: "Average GPA",
    value: "3.45",
    change: "+0.15",
    icon: TrendingUp,
    color: "text-destructive",
  },
];

const recentActivity = [
  {
    id: 1,
    action: "New student registered",
    user: "John Smith",
    time: "5 minutes ago",
  },
  {
    id: 2,
    action: "Course created",
    user: "Dr. Sarah Johnson",
    time: "1 hour ago",
  },
  {
    id: 3,
    action: "Grades updated",
    user: "Prof. Michael Brown",
    time: "2 hours ago",
  },
  {
    id: 4,
    action: "New announcement posted",
    user: "Admin",
    time: "3 hours ago",
  },
];

export default function Admin() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Manage students, lecturers, and courses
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
              <p className="text-xs text-success">
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Activity */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest actions in the system</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start justify-between border-b pb-4 last:border-0 last:pb-0"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">
                      {activity.user}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {activity.time}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common administrative tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <button className="w-full rounded-lg bg-primary p-3 text-left font-medium text-primary-foreground hover:bg-primary/90">
              Add New Student
            </button>
            <button className="w-full rounded-lg bg-secondary p-3 text-left font-medium hover:bg-secondary/80">
              Add New Lecturer
            </button>
            <button className="w-full rounded-lg bg-secondary p-3 text-left font-medium hover:bg-secondary/80">
              Create New Course
            </button>
            <button className="w-full rounded-lg bg-secondary p-3 text-left font-medium hover:bg-secondary/80">
              Post Announcement
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
