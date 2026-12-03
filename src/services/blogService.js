import axios from "axios";
import whyThirdBiomeExistsImg from "../v5/assets/why-third-biome-exists.jpg";
import understandingPostbioticsGuideImg from "../v5/assets/understanding-postbiotics-guide.jpg";
import whatIsButyrateGuideImg from "../v5/assets/what-is-butyrate-guide.jpg";
import whyProbioticsFailGuideImg from "../v5/assets/why-probiotics-fail-guide.jpg";
import gutBrainAxisGuideImg from "../v5/assets/gut-brain-axis-guide.jpg";
import whyGutFeelsOffGuideImg from "../v5/assets/why-gut-feels-off-guide.jpg";
import microencapsulatedTributyrateGuideImg from "../v5/assets/microencapsulated-tributyrate-guide.jpg";
import gutTalksToBrainGuideImg from "../v5/assets/gut-talks-to-brain-guide.jpg";
import whyDigestionIsOffGuideImg from "../v5/assets/why-digestion-is-off-guide.jpg";

const publicBlogClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "https://admin.thirdbiome.com/api/v1",
    headers: {
        Accept: "application/json",
    },
});

const mapBlogImage = (blog) => {
    if (!blog) return blog;
    if (blog.image && String(blog.image).trim() !== "") {
        return blog;
    }
    if (
        blog.slug?.includes("third-biome-indias-first-patented-postbiotic") ||
        blog.title?.includes("Complete Story") ||
        blog.image?.includes("5C5Ad0iPVC2A3TXwy6JS")
    ) {
        return { ...blog, image: whyThirdBiomeExistsImg };
    }
    if (
        blog.slug?.includes("what-is-a-postbiotic-indias-complete-scientific-guide") ||
        blog.title?.includes("Understanding Postbiotics") ||
        blog.image?.includes("Nue4sm88jWq5vqjmqeOL")
    ) {
        return { ...blog, image: understandingPostbioticsGuideImg };
    }
    if (
        blog.slug?.includes("what-is-butyrate-the-gut-molecule-every-indian-needs-to-know") ||
        blog.title?.includes("What Is Butyrate") ||
        blog.image?.includes("MPNzFfxQF8QInycUfV16")
    ) {
        return { ...blog, image: whatIsButyrateGuideImg };
    }
    if (
        blog.slug?.includes("why-probiotics-fail-50-of-the-time-and-the-postbiotic-fix") ||
        blog.title?.includes("Why Probiotics Fail") ||
        blog.image?.includes("e72Si1NlUU7z56YoGRmW")
    ) {
        return { ...blog, image: whyProbioticsFailGuideImg };
    }
    if (
        blog.slug?.includes("the-gut-brain-axis-how-your-gut-controls-your-mood-focus-and-energy") ||
        blog.title?.includes("The Gut-Brain Axis: How Your Gut Controls Your Mood") ||
        blog.image?.includes("8QgE1uAhMcz5q8SAnmdK")
    ) {
        return { ...blog, image: gutBrainAxisGuideImg };
    }
    if (
        blog.slug?.includes("why-does-your-gut-feel-off") ||
        blog.title?.includes("Why Does Your Gut Feel") ||
        blog.image?.includes("d36ClpWR7pQZUmfqQX2G")
    ) {
        return { ...blog, image: whyGutFeelsOffGuideImg };
    }
    if (
        blog.slug?.includes("how-does-microencapsulated-tributyrate-work") ||
        blog.title?.includes("Microencapsulated Tributyrate") ||
        blog.image?.includes("Er8nGBgMXtOu09gipeTt")
    ) {
        return { ...blog, image: microencapsulatedTributyrateGuideImg };
    }
    if (
        blog.slug?.includes("how-your-gut-talks-to-your-brain") ||
        blog.title?.includes("How Your Gut Talks to Your Brain") ||
        blog.image?.includes("tfsSuHKgpZzZqxFVQO0c")
    ) {
        return { ...blog, image: gutTalksToBrainGuideImg };
    }
    if (
        blog.slug?.includes("why-is-my-digestion-not-normal") ||
        blog.title?.includes("Why Is My Digestion Not Normal") ||
        blog.title?.includes("Why is your Digestion Off") ||
        blog.image?.includes("bllzScHeFsMfkW3B2oVB")
    ) {
        return { ...blog, image: whyDigestionIsOffGuideImg };
    }
    return blog;
};

// Get all blogs from dynamic API (cache-busted so CMS edits/deletes reflect immediately)
export const getBlogs = async (params = {}) => {
    try {
        const response = await publicBlogClient.get("/blog", {
            params: { ...params, _t: Date.now() },
        });

        if (response.data.success) {
            const data = Array.isArray(response.data.data)
                ? response.data.data.map(mapBlogImage)
                : response.data.data;
            return { ...response.data, data };
        } else {
            throw new Error(response.data.message || "Failed to fetch blogs");
        }
    } catch (error) {
        console.error("Error fetching blogs:", error);
        throw error;
    }
};

// Get single blog by ID or slug if supported
export const getBlogBySlug = async (slug) => {
    try {
        const response = await publicBlogClient.get(`/blog/${slug}`, {
            params: { _t: Date.now() },
        });

        if (response.data.success) {
            return {
                ...response.data,
                data: mapBlogImage(response.data.data),
            };
        } else {
            throw new Error(response.data.message || "Failed to fetch blog");
        }
    } catch (error) {
        console.error("Error fetching blog details:", error);
        throw error;
    }
};
