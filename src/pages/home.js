import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function ReviewCarousel() {
  const reviews = [
    {
      name: "Riya Sharma",
      feedback: "Aviation made my visa process so smooth and fast. Highly recommended!",
      photo: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      name: "Ankit Verma",
      feedback: "Amazing support team. I got all the documents sorted quickly!",
      photo: "https://randomuser.me/api/portraits/men/45.jpg"
    },
    {
      name: "Sara Khan",
      feedback: "The platform is very user-friendly and efficient. 10/10 experience.",
      photo: "https://randomuser.me/api/portraits/women/46.jpg"
    }
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "50px 0", background: "#f8f9fa" }}>
      <h2 style={{ marginBottom: "30px" }}>What Our Customers Say</h2>
      <div
        style={{
          maxWidth: "500px",
          margin: "0 auto",
          background: "#fff",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          transition: "all 0.5s ease"
        }}
      >
        <img
          src={reviews[index].photo}
          alt={reviews[index].name}
          style={{ width: "80px", borderRadius: "50%", marginBottom: "20px" }}
        />
        <p style={{ fontStyle: "italic", marginBottom: "15px" }}>"{reviews[index].feedback}"</p>
        <h5 style={{ margin: "0", color: "#007bff" }}>— {reviews[index].name}</h5>
      </div>
    </div>
  );
}

function Home() {
  const navigate = useNavigate();

  const team = [
    {
      name: "Aarav Mehta",
      role: "Senior Visa Advisor",
      img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=500&q=80"
    },
    {
      name: "Ishita Roy",
      role: "Immigration Expert",
      img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=500&q=80"
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <div className="hero_bg_box" style={{ position: "relative", textAlign: "center", color: "white" }}>
        <div className="img-box">
          <img
            src="/images/hero-bg.jpg"
            alt="Hero Background"
            style={{ width: "100%", height: "auto", objectFit: "cover" }}
          />
        </div>
        <div
          className="hero_content"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            padding: "40px",
            borderRadius: "12px",
            maxWidth: "600px",
          }}
        >
          <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>Simplify Your Visa Journey</h1>
          <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
            Welcome to Aviation — your trusted platform for selecting the right visa effortlessly.
            Get expert guidance, country-specific requirements, and a smooth application process tailored to your needs.
            </p>
        </div>
        </div>

      {/* Team Section */}
      <section style={{ backgroundColor: "#f8f9fa", padding: "60px 20px", textAlign: "center" }}>
        <h2 style={{ fontSize: "2.5rem", marginBottom: "40px" }}>Meet Our Professional Guides</h2>
        <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap", marginTop: "40px" }}>
          {team.map((person, idx) => (
            <div key={idx} style={{
              width: "250px",
              backgroundColor: "#ffffff",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              overflow: "hidden",
              transition: "transform 0.3s ease",
            }}>
              <img
                src={person.img}
                alt={person.name}
                style={{ width: "100%", height: "250px", objectFit: "cover" }}
              />
              <div style={{ padding: "15px", textAlign: "center" }}>
                <h4 style={{ margin: "10px 0 5px" }}>{person.name}</h4>
                <p style={{ color: "#777", fontSize: "0.95rem" }}>{person.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Review Section */}
      <ReviewCarousel />
    </>
  );
}

export default Home;
