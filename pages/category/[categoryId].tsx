import { useRouter } from "next/router";
import { Box, Card, Typography, Button } from "@mui/material";
import { useServicesByCategory } from "@/customHooks/cms.query.hooks";

const CategoryServices = () => {
  const router = useRouter();
  const { categoryId } = router.query;

  const { data, isLoading, isError } = useServicesByCategory(
    categoryId as string
  );

  if (isLoading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  if (isError) return <h2 style={{ textAlign: "center" }}>Failed to load</h2>;

  const services = data?.data || [];

  return (
    <Box
      sx={{
        maxWidth: "900px",
        margin: "40px auto",
        padding: "20px",
      }}
    >
      <Typography
        variant="h4"
        sx={{
          textAlign: "center",
          fontWeight: "bold",
          marginBottom: "30px",
        }}
      >
        {data?.message}
      </Typography>

      {/* SERVICES LIST */}
      <div>
        {services.map((service) => (
          <Card
            key={service._id}
            style={{
              padding: "20px",
              marginBottom: "20px",
              borderRadius: "12px",
              border: "1px solid #ddd",
              transition: "0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow =
                "0 8px 20px rgba(0,0,0,0.1)";
              e.currentTarget.style.transform = "translateY(-3px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: "bold" }}>
              {service.name}
            </Typography>

            <Typography
              variant="body1"
              sx={{ marginTop: "10px", color: "#555" }}
            >
              {service.description}
            </Typography>

            <Typography
              variant="body2"
              sx={{ marginTop: "8px", fontWeight: "bold", color: "#2e7d32" }}
            >
              ₹{service.price}
            </Typography>

            <Typography variant="body2" sx={{ marginTop: "5px" }}>
              Duration: {service.estimatedDuration}
            </Typography>

            <Button
              variant="contained"
              sx={{
                marginTop: "15px",
                textTransform: "none",
                borderRadius: "8px",
                background: "linear-gradient(45deg, #667eea, #764ba2)",
              }}
              onClick={() => router.push(`/book/${service._id}`)}
            >
              Book Now
            </Button>
          </Card>
        ))}
      </div>
    </Box>
  );
};

export default CategoryServices;
