import roboticsImage from "@/assets/stem-robotics.jpg";
import discoveryImage from "@/assets/stem-discovery.jpg";

export const programs = [
  {
    slug: "after-school",
    name: "After-School STEM",
    category: "Keep the questions going",
    summary:
      "A hands-on space to explore science, technology, engineering and math beyond the school day.",
    image: roboticsImage,
    imageAlt: "Students working together on a small wheeled engineering project",
  },
  {
    slug: "summer-camps",
    name: "STEM Summer Camps",
    category: "Big ideas, built together",
    summary:
      "Seasonal learning filled with creative projects, experiments and challenges to solve as a team.",
    image: discoveryImage,
    imageAlt: "Students investigating a colorful hands-on science experiment",
  },
  {
    slug: "workshops",
    name: "Workshops & Special Events",
    category: "A day to discover",
    summary:
      "Focused, project-based sessions shaped around a shared question, theme or special occasion.",
    image: roboticsImage,
    imageAlt: "Children testing a colorful robotics project together",
  },
  {
    slug: "engineering",
    name: "Engineering & Design",
    category: "Imagine · make · improve",
    summary:
      "Turn a first idea into a model, test what works and learn from every new attempt.",
    image: roboticsImage,
    imageAlt: "Close view of students building a small engineering model",
  },
  {
    slug: "science",
    name: "Science Experiments",
    category: "Look a little closer",
    summary:
      "Observe, predict, experiment and make sense of the surprising things happening around us.",
    image: discoveryImage,
    imageAlt: "Students exploring liquids and color in a guided science activity",
  },
  {
    slug: "technology",
    name: "Technology & Innovation",
    category: "Create what comes next",
    summary:
      "Explore coding ideas, robotics and digital creativity through approachable projects.",
    image: roboticsImage,
    imageAlt: "A student team collaborating around a small classroom robot",
  },
  {
    slug: "custom-programs",
    name: "Customized STEM Programs",
    category: "Made for your group",
    summary:
      "A collaborative starting point for schools, recreation departments and community partners.",
    image: discoveryImage,
    imageAlt: "A group of learners sharing a guided STEM activity",
  },
  {
    slug: "birthday-parties",
    name: "STEM Birthday Parties",
    category: "A celebration with a spark",
    summary:
      "Bring friends together for a celebration centered on hands-on projects and discovery.",
    image: roboticsImage,
    imageAlt: "Children gathered around a colorful build-and-test project",
  },
] as const;

export const programNames = programs.map((program) => program.name) as [string, ...string[]];

export const programHighlights = [
  {
    number: "01",
    title: "Start with a question",
    copy: "Every experience begins with something worth exploring.",
  },
  {
    number: "02",
    title: "Make it tangible",
    copy: "Learners use real materials, ideas and teamwork to build an answer.",
  },
  {
    number: "03",
    title: "Keep experimenting",
    copy: "Testing, adjusting and trying again are all part of the discovery.",
  },
] as const;

export const learningNotes = [
  {
    number: "01",
    title: "The engineer’s loop",
    category: "Design thinking",
    excerpt:
      "Imagine, build, test and refine. A simple cycle gives young makers permission to improve an idea instead of expecting a perfect first try.",
  },
  {
    number: "02",
    title: "Make room for a better question",
    category: "Curiosity in practice",
    excerpt:
      "A prediction turns an experiment into an investigation. Ask what might happen, test it safely and talk about what changed.",
  },
  {
    number: "03",
    title: "Small materials, big possibilities",
    category: "Learning at home",
    excerpt:
      "Cardboard, paper and everyday objects can become the start of a design challenge when children have room to imagine and try.",
  },
] as const;