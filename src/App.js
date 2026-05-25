import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Badge from "react-bootstrap/Badge";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

const firstName = "Jordan";

function App() {
  const greeting = firstName ? `Hello, ${firstName}!` : "Hello, there!";
  const welcomeImageUrl =
    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=200&h=200&fit=crop";

  return (
    <div className="App">
      <div className="app-background" />
      <Container className="app-container py-5">
        <header className="app-header text-center mb-4">
          <Badge bg="light" text="dark" className="featured-badge mb-2">
            Featured Product
          </Badge>
          <h1 className="app-title">Tech Boutique</h1>
        </header>

        <Card className="product-card shadow-lg border-0 mx-auto">
          <div className="card-accent" />
          <Card.Body className="p-4">
            <div className="product-layout">
              <div className="product-image-wrap">
                <Image />
              </div>
              <div className="product-details">
                <Name />
                <Price />
                <Description />
              </div>
            </div>
          </Card.Body>
        </Card>

        <section className="greeting-section text-center mt-5">
          <p className="greeting-message">{greeting}</p>
          {firstName && (
            <img
              src={welcomeImageUrl}
              alt="Welcome"
              className="welcome-image rounded-circle shadow"
            />
          )}
        </section>
      </Container>
    </div>
  );
}

export default App;
