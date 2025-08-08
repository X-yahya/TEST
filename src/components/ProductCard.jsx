import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const dispatch = useDispatch();

  const addProduct = (p) => {
    if (p.outOfStock) return;
    dispatch(addCart(p));
    toast.custom(
      (t) => (
        <div
          style={{
            padding: "10px 18px",
            background: "rgba(28,28,28,0.85)",
            backdropFilter: "blur(10px)",
            borderRadius: "12px",
            color: "#fff",
            fontSize: "0.9rem",
            fontWeight: 500,
            boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
            transform: t.visible ? "translateY(0px)" : "translateY(-20px)",
            opacity: t.visible ? 1 : 0,
            transition: "all 0.3s ease",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span style={{ fontSize: "1rem" }}>🛒</span> Added to cart
        </div>
      ),
      { duration: 1500 }
    );
  };

  const outOfStock = product.rating?.count < 50;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 10,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 10,
    });
  };

  return (
    <div
      className="col-lg-3 col-md-4 col-sm-6 col-12 mb-4"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePos({ x: 0, y: 0 });
      }}
    >
      <div
        className="rounded-4 shadow-sm hover:shadow-xl h-100 d-flex flex-column position-relative"
        style={{
          overflow: "hidden",
          transform: `translateY(${isHovered ? "-6px" : "0"}) rotateX(${mousePos.y}deg) rotateY(${mousePos.x}deg)`,
          border: "1px solid rgba(255,255,255,0.08)",
          background: "linear-gradient(145deg, #ffffff, #f5f5f5)",
          transition: "transform 0.4s ease, box-shadow 0.4s ease",
        }}
        onMouseMove={handleMouseMove}
      >
        {outOfStock && (
          <div
            style={{
              position: "absolute",
              top: "10px",
              right: "-30px",
              transform: "rotate(45deg)",
              background: "linear-gradient(135deg, #ff3d3d, #b31217)",
              color: "white",
              padding: "6px 40px",
              fontSize: "0.8rem",
              fontWeight: "bold",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              zIndex: 2,
            }}
          >
            OUT OF STOCK
          </div>
        )}

        <Link
          to={`/products/${product.id}`}
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <div
            style={{
              height: "250px",
              background: "linear-gradient(180deg, #fdfdfd, #f4f4f4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px",
              overflow: "hidden",
              position: "relative",
            }}
          >
            <img
              src={product.image}
              alt={product.title}
              style={{
                maxHeight: "90%",
                maxWidth: "90%",
                objectFit: "contain",
                transform: isHovered
                  ? "scale(1.08) rotateZ(1deg)"
                  : "scale(1) rotateZ(0)",
                transition: "transform 0.5s ease",
                filter: isHovered
                  ? "drop-shadow(0 8px 15px rgba(0,0,0,0.15))"
                  : "none",
              }}
            />
          </div>
        </Link>

        <div className="p-3 d-flex flex-column flex-grow-1">

          <Link
            to={`/products/${product.id}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <h6
              className="fw-semibold text-dark"
              style={{
                fontSize: "0.95rem",
                minHeight: "2.8rem", // space for 2 lines
                overflow: "hidden",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                lineHeight: "1.4rem",
                marginBottom: "0.5rem",
              }}
            >
              {product.title}
            </h6>
          </Link>

          <p
            className="fw-bold"
            style={{
              fontSize: "1.05rem",
              minHeight: "1.5rem",
              marginBottom: "1rem",
              background: "linear-gradient(90deg, #111, #444)",
              WebkitBackgroundClip: "text",
              color: "transparent",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            ${product.price.toFixed(2)}
          </p>

          <div style={{ minHeight: "38px" }}>
            <select
              className="form-select form-select-sm mb-3 rounded-3 border-light"
              style={{
                fontSize: "0.85rem",
                boxShadow: isHovered ? "0 0 8px rgba(0,0,0,0.05)" : "none",
              }}
            >
              <option value="">Select an option</option>
              <option value="Default">Default</option>
            </select>
          </div>
          <div className="mt-auto">
            {outOfStock ? (
              <button
                className="btn btn-secondary w-100 py-2 rounded-3 fw-medium"
                style={{ fontSize: "0.9rem", opacity: 0.7 }}
                disabled
              >
                Out of Stock
              </button>
            ) : (
              <button
                className="btn w-100 py-2 rounded-3 fw-medium"
                style={{
                  fontSize: "0.9rem",
                  letterSpacing: "0.3px",
                  background: "linear-gradient(90deg, #111, #333)",
                  color: "#fff",
                  position: "relative",
                  overflow: "hidden",
                }}
                onClick={() => addProduct(product)}
                onMouseDown={(e) => {
                  const ripple = document.createElement("span");
                  ripple.className = "ripple";
                  ripple.style.left = `${e.nativeEvent.offsetX}px`;
                  ripple.style.top = `${e.nativeEvent.offsetY}px`;
                  e.currentTarget.appendChild(ripple);
                  setTimeout(() => ripple.remove(), 500);
                }}
              >
                Add to Cart
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
