import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Clock, Users } from "lucide-react";

const courses = [
  {
    id: 1,
    code: "CS201",
    name: "Data Structures and Algorithms",
    instructor: "Dr. John Smith",
    schedule: "Mon, Wed, Fri 10:00 AM",
    progress: 75,
    credits: 3,
    enrolled: 45,
    status: "active",
  },
  {
    id: 2,
    code: "CS305",
    name: "Web Development",
    instructor: "Prof. Sarah Johnson",
    schedule: "Tue, Thu 2:00 PM",
    progress: 60,
    credits: 4,
    enrolled: 38,
    status: "active",
  },
  {
    id: 3,
    code: "CS401",
    name: "Database Management Systems",
    instructor: "Dr. Michael Brown",
    schedule: "Mon, Wed 3:00 PM",
    progress: 85,
    credits: 3,
    enrolled: 42,
    status: "active",
  },
  {
    id: 4,
    code: "CS302",
    name: "Operating Systems",
    instructor: "Dr. Emily Davis",
    schedule: "Tue, Thu 10:00 AM",
    progress: 55,
    credits: 3,
    enrolled: 40,
    status: "active",
  },
  {
    id: 5,
    code: "CS450",
    name: "Machine Learning",
    instructor: "Prof. David Wilson",
    schedule: "Wed, Fri 1:00 PM",
    progress: 40,
    credits: 4,
    enrolled: 35,
    status: "active",
  },
  {
    id: 6,
    code: "CS350",
    name: "Software Engineering",
    instructor: "Dr. Lisa Anderson",
    schedule: "Mon, Thu 11:00 AM",
    progress: 70,
    credits: 3,
    enrolled: 50,
    status: "active",
  },
];

export default function Courses() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Courses</h1>
          <p className="text-muted-foreground">
            Manage your enrolled courses and track progress
          </p>
        </div>
        <Badge variant="secondary" className="text-sm">
          {courses.length} Courses
        </Badge>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <Card key={course.id} className="shadow-card transition-all hover:shadow-lg">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <Badge variant="outline">{course.code}</Badge>
                  <CardTitle className="text-lg">{course.name}</CardTitle>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <BookOpen className="h-5 w-5 text-primary" />
                </div>
              </div>
              <CardDescription>{course.instructor}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium">{course.progress}%</span>
                </div>
                <Progress value={course.progress} />
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{course.credits} credits</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>{course.enrolled}</span>
                </div>
              </div>

              <div className="text-sm text-muted-foreground">
                <Clock className="mr-1 inline h-4 w-4" />
                {course.schedule}
              </div>

              <Button className="w-full">View Details</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
