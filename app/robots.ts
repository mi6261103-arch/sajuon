import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return { rules:{userAgent:"*",allow:"/",disallow:["/admin","/api"]}, sitemap:"https://sajuon.example.com/sitemap.xml" };
}
