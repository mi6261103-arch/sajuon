import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["","/analysis","/compatibility","/today","/login","/mypage","/support"].map((path)=>({
    url:`https://sajuon.example.com${path}`,
    lastModified:new Date(),
  }));
}
