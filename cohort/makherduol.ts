interface CohortMember {
    name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Maker Duol",
  location: "Kakuma, Kenya",
  goals: [
    "Master full-stack MERN development",
    "Build scalable web applications",
    "Collaborate effectively with Git and GitHub"
  ],
  githubUrl: "https://github.com/<your-github-username>"
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(me));
