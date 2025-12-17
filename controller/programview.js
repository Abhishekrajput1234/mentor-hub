var mongoose=require("mongoose")

const programs = [
  {
    id: 1,
    name: "Startup Founders & Entrepreneurs",
    image: "/image/pic2.avif",
    description:
      "A complete mentorship program designed to help startup founders build clarity, validate ideas, improve execution, and scale their business with confidence. Learn real-world strategies for fundraising, product development, team building, and navigating the early-stage startup journey with expert guidance."
  },
  {
    id: 2,
    name: "Women Leaders & Entrepreneurs",
    image: "/image/pic3.avif",
    description:
      "A specialized program crafted to empower women leaders by building confidence, leadership excellence decision-making skills, and entrepreneurial clarity. Gain mentorship to overcome challenges, lead with impact, and grow your business or career in a supportive, inspiring environment designed specifically for women."
  },
  {
    id: 3,
    name: "Creatives & Performing Artists",
    image: "/image/pic4.avif",
    description:
      "A mentorship track for artists, performers, designers, and all creative professionals who want to refine their craft, build a strong personal brand, and grow their career. Learn how to showcase your work, attract opportunities, and create a sustainable creative journey with professional guidance."
  },
  {
    id: 4,
    name: "Professionals & Executives",
    image: "/image/pic5.avif",
    description:
      "A program focused on career growth, leadership development, communication mastery, and strategic thinking. Perfect for mid-level and senior professionals who want to accelerate their career, move into leadership roles, or improve performance through personalized mentorship and practical real-world frameworks."
  },
  {
    id: 5,
    name: "Small Business Owners & Solopreneurs",
    image: "/image/pic6.avif",
    description:
      "Designed for small business owners and solo professionals looking to grow, organize, and scale their business. Learn practical strategies for marketing, operations, customer engagement, pricing, and improving profitability—backed by expert mentorship tailored for small business challenges."
  },
  {
    id: 6,
    name: "Creators & Digital Personal Brands",
    image: "/image/pic7.avif",
    description:
      "A growth-oriented mentorship track for influencers, digital creators, coaches, and online educators. Learn how to grow an audience, monetize your content, improve consistency, and build a strong, trustworthy online brand with clear positioning and long-term strategy guidance."
  },
];



const viewprogram=(req,res)=>{
    res.json(programs)

}



module.exports={viewprogram}