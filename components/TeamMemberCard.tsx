// components/TeamMemberCard.tsx
"use client";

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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  image: string;
  skills: string[];
  github: string;
  linkedin: string;
  twitter: string;
  email: string;
}

interface TeamMemberCardProps {
  member: TeamMember;
  delay?: number;
}

export function TeamMemberCard({ member, delay = 0 }: TeamMemberCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="h-full"
    >
      {/* اضافه کردن min-h-[400px] برای ارتفاع ثابت */}
      <Card className="group relative overflow-hidden hover:shadow-2xl transition-all duration-500 border-0 bg-gradient-to-br from-white to-gray-50/80 backdrop-blur-sm h-full flex flex-col shadow-lg min-h-[400px]">
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 to-purple-600/90 opacity-0 group-hover:opacity-100 transition-all duration-500 z-10 flex items-center justify-center p-6">
          <div className="text-center space-y-4 text-white w-full">
            <div className="space-y-2">
              <h3 className="font-bold text-lg">{member.name}</h3>
              <p className="text-white/80 text-sm">{member.role}</p>
            </div>
            <p className="text-white/90 text-sm leading-relaxed line-clamp-4 h-20 overflow-hidden">
              {member.bio}
            </p>
            <div className="flex justify-center gap-3 pt-2">
              {[
                { icon: Github, href: member.github },
                { icon: Linkedin, href: member.linkedin },
                { icon: Twitter, href: member.twitter },
                { icon: Mail, href: `mailto:${member.email}` },
              ].map((social, i) => (
                <motion.div key={i} whileHover={{ scale: 1.1 }}>
                  <Button
                    size="icon"
                    variant="secondary"
                    className="h-10 w-10 rounded-full hover:scale-110 transition-all duration-300 bg-white/20 hover:bg-white/30"
                    asChild
                  >
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <social.icon className="h-4 w-4" />
                    </a>
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* محتوای اصلی با ساختار flex برای کنترل ارتفاع */}
        <div className="flex flex-col flex-1 p-6 min-h-0">
          {/* بخش آواتار و اطلاعات شخصی - ارتفاع ثابت */}
          <div className="flex flex-col items-center text-center space-y-4 mb-4 flex-shrink-0 min-h-[140px]">
            <Avatar className="h-20 w-20 border-4 border-background group-hover:scale-110 transition-transform duration-500 shadow-lg flex-shrink-0">
              <AvatarImage src={member.image} />
              <AvatarFallback className="text-lg bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="space-y-2 w-full">
              <CardTitle className="text-lg font-bold line-clamp-1 h-6 overflow-hidden">
                {member.name}
              </CardTitle>
              <CardDescription className="text-sm line-clamp-1 h-5 overflow-hidden">
                {member.role}
              </CardDescription>
            </div>
          </div>

          {/* بیوگرافی - ارتفاع ثابت */}
          <div className="mb-4 flex-shrink-0 min-h-[80px]">
            <p className="text-sm text-muted-foreground text-center line-clamp-3 leading-relaxed h-full overflow-hidden">
              {member.bio}
            </p>
          </div>

          {/* مهارت‌ها - همیشه در پایین */}
          <div className="flex flex-wrap gap-1 justify-center mt-auto pt-4 flex-shrink-0 min-h-[60px]">
            {member.skills.slice(0, 4).map((skill) => (
              <Badge
                key={skill}
                variant="outline"
                className="text-xs bg-white/50 backdrop-blur-sm"
              >
                {skill}
              </Badge>
            ))}
            {member.skills.length > 4 && (
              <Badge
                variant="outline"
                className="text-xs bg-white/50 backdrop-blur-sm"
              >
                +{member.skills.length - 4}
              </Badge>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
