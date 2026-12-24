import { ChapterRail } from "@/components/navigation/ChapterRail";
import { Chapter00Opening } from "@/components/chapters/Chapter00Opening";
import { Chapter01Introduction } from "@/components/chapters/Chapter01Introduction";
import { Chapter02Origin } from "@/components/chapters/Chapter02Origin";
import { Chapter03Mindset } from "@/components/chapters/Chapter03Mindset";
import { Chapter04Making } from "@/components/chapters/Chapter04Making";
import { Chapter05Leadership } from "@/components/chapters/Chapter05Leadership";
import { Chapter06Toolbox } from "@/components/chapters/Chapter06Toolbox";
import { Chapter07Present } from "@/components/chapters/Chapter07Present";
import { Chapter08Connection } from "@/components/chapters/Chapter08Connection";

export default function HomePage() {
  return (
    <div className="relative">
      <ChapterRail />
      <Chapter00Opening />
      <Chapter01Introduction />
      <Chapter02Origin />
      <Chapter03Mindset />
      <Chapter04Making />
      <Chapter05Leadership />
      <Chapter06Toolbox />
      <Chapter07Present />
      <Chapter08Connection />
    </div>
  );
}
