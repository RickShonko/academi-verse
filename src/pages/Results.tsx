import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, TrendingUp } from "lucide-react";

const semesters = [
  {
    id: 1,
    name: "Fall 2023",
    gpa: 3.8,
    courses: [
      { code: "CS101", name: "Introduction to Programming", grade: "A", credits: 3 },
      { code: "MATH201", name: "Calculus I", grade: "A-", credits: 4 },
      { code: "ENG101", name: "English Composition", grade: "B+", credits: 3 },
      { code: "PHY101", name: "Physics I", grade: "A", credits: 4 },
    ],
  },
  {
    id: 2,
    name: "Spring 2024",
    gpa: 3.7,
    courses: [
      { code: "CS201", name: "Data Structures", grade: "A-", credits: 3 },
      { code: "CS202", name: "Computer Architecture", grade: "B+", credits: 3 },
      { code: "MATH202", name: "Calculus II", grade: "A", credits: 4 },
      { code: "STAT301", name: "Statistics", grade: "A-", credits: 3 },
    ],
  },
];

const getGradeColor = (grade: string) => {
  if (grade.startsWith("A")) return "default";
  if (grade.startsWith("B")) return "secondary";
  if (grade.startsWith("C")) return "outline";
  return "destructive";
};

export default function Results() {
  const cumulativeGPA = (
    semesters.reduce((acc, sem) => acc + sem.gpa, 0) / semesters.length
  ).toFixed(2);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Academic Results</h1>
          <p className="text-muted-foreground">
            View your grades and academic performance
          </p>
        </div>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Download Transcript
        </Button>
      </div>

      {/* GPA Summary */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-success" />
            Cumulative GPA
          </CardTitle>
          <CardDescription>Overall academic performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-4xl font-bold text-success">{cumulativeGPA}</div>
        </CardContent>
      </Card>

      {/* Semester Results */}
      {semesters.map((semester) => (
        <Card key={semester.id} className="shadow-card">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{semester.name}</CardTitle>
                <CardDescription>Semester GPA: {semester.gpa}</CardDescription>
              </div>
              <Badge variant="secondary" className="text-lg">
                GPA: {semester.gpa}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course Code</TableHead>
                  <TableHead>Course Name</TableHead>
                  <TableHead className="text-center">Credits</TableHead>
                  <TableHead className="text-center">Grade</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {semester.courses.map((course) => (
                  <TableRow key={course.code}>
                    <TableCell className="font-medium">{course.code}</TableCell>
                    <TableCell>{course.name}</TableCell>
                    <TableCell className="text-center">{course.credits}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant={getGradeColor(course.grade)}>
                        {course.grade}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
