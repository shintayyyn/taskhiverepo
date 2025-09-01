"use client";
import Image from "next/image";

const teamMembers = [
  {
    name: "Shintaine R. Tajanlangit",
    role: "Project Manager",
    email: "shintainer@gmail.com",
    img: "/img/shintaine.jpg", // must exist in public/team/img/
  },
  {
    name: "Jumar A. Alibong",
    role: "Frontend Developer",
    email: "alibongjumar@example.com",
    img: "/img/jumar.jpg",
  },
  {
    name: "Eric Dave B. Estrera",
    role: "Backend Developer",
    email: "estreradave1233@gmail.com",
    img: "/img/ericdave.jpg",
  },
];

export default function TeamPage() {
  return (
    <div
      className="p-4 min-h-screen"
      style={{ background: "#0A2B5B", fontFamily: "Inter, sans-serif" }}
    >
      <h1 className="text-white text-3xl fw-bold mb-4">Our Team</h1>
      <div className="row g-4">
        {teamMembers.map((member, idx) => (
          <div className="col-12 col-md-6 col-lg-4" key={idx}>
            <div
              className="glass-card p-4 d-flex flex-column align-items-center text-center"
              style={{
                background: "rgba(255,255,255,0.1)",
                backdropFilter: "blur(12px)",
                borderRadius: "20px",
                color: "#fff",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
            >
              <Image
                src={member.img}
                alt={member.name}
                width={120}
                height={120}
                className="rounded-circle mb-3"
                style={{ objectFit: "cover" }}
              />
              <h5 className="fw-bold mb-1">{member.name}</h5>
              <p className="mb-2">{member.role}</p>
              <a
                href={`mailto:${member.email}`}
                className="text-white text-decoration-none"
              >
                {member.email}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
