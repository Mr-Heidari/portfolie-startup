// components/ProjectCard.tsx
"use client";

import Image from "next/image";
import { Link } from "@/i18n/routing";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Users, Target, BarChart3, ExternalLink } from "lucide-react";
import { useTranslations } from "next-intl";

export interface Project {
  id: number;
  title: string;
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  tech: string[];
  image: string;
  link: string;
  category: string;
  duration: string;
  teamSize: string;
  client: string;
  status: string;
}

interface ProjectCardProps {
  project: Project;
  delay?: number;
}

export function ProjectCard({ project, delay = 0 }: ProjectCardProps) {
  const t = useTranslations("projects");

  const getStatusText = (status: string) => {
    return status === "تکمیل شده" ? t("completed") : t("inProgress");
  };

  return (
    <div className="h-full">
      {/* اضافه کردن min-h-[550px] برای ارتفاع ثابت */}
      <Card className="overflow-hidden group transition-all duration-500 border-0 bg-gradient-to-br from-white to-gray-50/80 h-full flex flex-col min-h-[550px]">
        {/* Project Image با ارتفاع ثابت */}
        <div className="aspect-video overflow-hidden relative flex-shrink-0">
        
          <Image
            src={project.image}
            alt={project.title}
            width={600}
            height={400}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-4 left-4">
            <Badge
              variant={project.status === "تکمیل شده" ? "default" : "secondary"}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white"
            >
              {getStatusText(project.status)}
            </Badge>
          </div>
        </div>

        {/* محتوای کارت با ساختار flex برای کنترل ارتفاع */}
        <div className="flex flex-col flex-1 p-6 min-h-0">
          {/* Tech Stack - ارتفاع ثابت */}
          <div className="flex flex-wrap gap-1 mb-3 flex-shrink-0">
            {project.tech.slice(0, 3).map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="text-xs bg-white/50"
              >
                {tech}
              </Badge>
            ))}
            {project.tech.length > 3 && (
              <Badge variant="outline" className="text-xs bg-white/50">
                {t("moreTech", { count: project.tech.length - 3 })}
              </Badge>
            )}
          </div>

          {/* عنوان و توضیحات با ارتفاع ثابت */}
          <div className="flex-shrink-0 mb-4 min-h-[90px]">
            <CardTitle className="text-xl mb-2 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2 h-14 overflow-hidden">
              {project.title}
            </CardTitle>
            <CardDescription className="line-clamp-2 leading-relaxed h-12 overflow-hidden">
              {project.description}
            </CardDescription>
          </div>

          {/* Project Meta - ارتفاع ثابت */}
          <div className="grid grid-cols-3 gap-2 mb-4 text-xs text-muted-foreground flex-shrink-0">
            <div className="flex items-center gap-1 bg-blue-50 px-2 py-1.5 rounded-full justify-center">
              <Calendar className="h-3 w-3" />
              <span className="truncate">{project.duration}</span>
            </div>
            <div className="flex items-center gap-1 bg-purple-50 px-2 py-1.5 rounded-full justify-center">
              <Users className="h-3 w-3" />
              <span className="truncate">{project.teamSize}</span>
            </div>
            <div className="flex items-center gap-1 bg-green-50 px-2 py-1.5 rounded-full justify-center">
              <Target className="h-3 w-3" />
              <span className="truncate">{project.client}</span>
            </div>
          </div>

          {/* Key Results - ارتفاع ثابت */}
          <div className="space-y-2 mb-4 flex-shrink-0 min-h-[80px]">
            <div className="flex items-center gap-2 text-sm font-medium">
              <BarChart3 className="h-4 w-4 text-green-600" />
              {t("keyResults")}:
            </div>
            <ul className="space-y-1 text-xs text-muted-foreground">
              {project.results.slice(0, 2).map((result, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 line-clamp-2 h-8 overflow-hidden"
                >
                  <div className="w-1 h-1 rounded-full bg-green-600 mt-1.5 flex-shrink-0" />
                  <span className="flex-1">{result}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Challenge Preview - ارتفاع ثابت و انعطاف‌پذیر */}
          <div className="mb-4 flex-1 min-h-0">
            <div className="h-full overflow-hidden">
              <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed h-16 overflow-hidden">
                <span className="font-medium">{t("challenge")}: </span>
                {project.challenge}
              </p>
            </div>
          </div>

          {/* Actions - همیشه در پایین */}
          <div className="flex gap-2 mt-auto pt-4 flex-shrink-0">
            <Button
              variant="default"
              size="sm"
              asChild
              className="w-full group/btn h-10 rounded-xl"
            >
              <Link href={'#'} onClick={(e)=>e.preventDefault()}>
                {t("caseStudy")}
                <ExternalLink className="h-4 w-4 mr-2 transition-transform group-hover/btn:scale-110" />
              </Link>
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
