import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { api_url } from "../../utils/ApiClient";

interface ExcursionData {
  Hotel: number;
  HotelName: string;
  Price: number;
  Paid: number;
  Unpaid: number;
  RecordCount: number;
  FirstDate: string;
  LastDate: string;
}

interface DateRange {
  FromDate: string;
  ToDate: string;
}

interface Summary {
  totalPrice: number;
  totalPaid: number;
  totalUnpaid: number;
  grandTotal: number;
}

interface ApiResponse {
  success: boolean;
  data: ExcursionData[];
  count: number;
  dateRange: DateRange;
  summary: Summary;
}

const Excursions: React.FC = () => {
  const navigate = useNavigate();
  const [excursionsData, setExcursionsData] = useState<ExcursionData[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const [fromDate, setFromDate] = useState<string>("");
  const [toDate, setToDate] = useState<string>("");

  // Function to fetch excursions data
  const fetchExcursionsData = async (dateFilter?: DateRange) => {
    setLoading(true);
    setError("");

    try {
      const requestBody = dateFilter || {};

      const response = await fetch(`${api_url}/excursionsGrouped/period`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: ApiResponse = await response.json();

      if (result.success) {
        setExcursionsData(result.data);
        setSummary(result.summary);
      } else {
        setError("Failed to load data");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
    } finally {
      setLoading(false);
    }
  };

  // Load initial data on component mount
  useEffect(() => {
    fetchExcursionsData();
  }, []);

  // Handle date filter submission
  const handleDateFilter = () => {
    if (fromDate && toDate) {
      const dateFilter: DateRange = {
        FromDate: fromDate,
        ToDate: toDate,
      };
      fetchExcursionsData(dateFilter);
    }
  };

  // Clear date filter
  const clearDateFilter = () => {
    setFromDate("");
    setToDate("");
    fetchExcursionsData();
  };

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "EGP",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  // Format date
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: "#f5f5f5",
        minHeight: "100vh",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginBottom: "30px",
            gap: "16px",
          }}
        >
          {/* Navigation Button */}
          <div style={{ 
            width: "100%", 
            display: "flex", 
            justifyContent: "flex-end",
            marginBottom: "8px"
          }}>
            <button
              onClick={() => navigate("/boats")}
              style={{
                padding: "10px 16px",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white",
                border: "none",
                borderRadius: "10px",
                fontSize: "13px",
                fontWeight: "600",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                maxWidth: "fit-content",
              }}
              onMouseEnter={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.transform = "translateY(-2px)";
                target.style.boxShadow = "0 6px 20px rgba(102, 126, 234, 0.5)";
              }}
              onMouseLeave={(e) => {
                const target = e.target as HTMLButtonElement;
                target.style.transform = "translateY(0px)";
                target.style.boxShadow = "0 4px 15px rgba(102, 126, 234, 0.4)";
              }}
            >
              <span>🚢</span>
              Boats
            </button>
          </div>

          <h1
            style={{
              fontSize: "28px",
              fontWeight: "bold",
              color: "#333",
              marginBottom: "10px",
            }}
          >
            Vouchers Report
          </h1>
          <p style={{ color: "#666", fontSize: "16px" }}>
            Period-based financial overview
          </p>
        </div>

        {/* Date Filter Card */}
        <div
          style={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            borderRadius: "20px",
            boxShadow: "0 10px 25px rgba(102, 126, 234, 0.3)",
            padding: "28px",
            marginBottom: "28px",
            border: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "24px",
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.2)",
                borderRadius: "12px",
                padding: "12px",
                marginRight: "16px",
              }}
            >
              📅
            </div>
            <div>
              <h2
                style={{
                  fontSize: "24px",
                  fontWeight: "700",
                  color: "white",
                  margin: "0 0 4px 0",
                }}
              >
                Date Filter
              </h2>
              <p
                style={{
                  fontSize: "14px",
                  color: "rgba(255, 255, 255, 0.8)",
                  margin: 0,
                }}
              >
                Select period for your report
              </p>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.95)",
              borderRadius: "16px",
              padding: "24px",
              backdropFilter: "blur(10px)",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: "16px",
                  flexDirection: "column",
                }}
              >
                <div style={{ width: "100%" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "14px",
                      fontWeight: "600",
                      color: "#374151",
                      marginBottom: "8px",
                    }}
                  >
                    🗓️ From Date
                  </label>
                  <input
                    type="date"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    style={{
                      width: "100%",
                      maxWidth: "100%",
                      padding: "12px 14px",
                      border: "2px solid #e5e7eb",
                      borderRadius: "12px",
                      fontSize: "16px",
                      transition: "all 0.3s ease",
                      outline: "none",
                      backgroundColor: "white",
                      boxSizing: "border-box",
                    }}
                    onFocus={(e) => {
                      const target = e.target as HTMLInputElement;
                      target.style.borderColor = "#667eea";
                      target.style.boxShadow =
                        "0 0 0 3px rgba(102, 126, 234, 0.1)";
                    }}
                    onBlur={(e) => {
                      const target = e.target as HTMLInputElement;
                      target.style.borderColor = "#e5e7eb";
                      target.style.boxShadow = "none";
                    }}
                  />
                </div>
                <div style={{ width: "100%" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "14px",
                      fontWeight: "600",
                      color: "#374151",
                      marginBottom: "8px",
                    }}
                  >
                    📅 To Date
                  </label>
                  <input
                    type="date"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    style={{
                      width: "100%",
                      maxWidth: "100%",
                      padding: "12px 14px",
                      border: "2px solid #e5e7eb",
                      borderRadius: "12px",
                      fontSize: "16px",
                      transition: "all 0.3s ease",
                      outline: "none",
                      backgroundColor: "white",
                      boxSizing: "border-box",
                    }}
                    onFocus={(e) => {
                      const target = e.target as HTMLInputElement;
                      target.style.borderColor = "#667eea";
                      target.style.boxShadow =
                        "0 0 0 3px rgba(102, 126, 234, 0.1)";
                    }}
                    onBlur={(e) => {
                      const target = e.target as HTMLInputElement;
                      target.style.borderColor = "#e5e7eb";
                      target.style.boxShadow = "none";
                    }}
                  />
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: "12px",
                flexDirection: "column",
              }}
            >
              <button
                onClick={handleDateFilter}
                disabled={!fromDate || !toDate || loading}
                style={{
                  width: "100%",
                  padding: "14px 20px",
                  background:
                    !fromDate || !toDate || loading
                      ? "#d1d5db"
                      : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "12px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor:
                    !fromDate || !toDate || loading ? "not-allowed" : "pointer",
                  transition: "all 0.3s ease",
                  boxShadow:
                    !fromDate || !toDate || loading
                      ? "none"
                      : "0 4px 15px rgba(102, 126, 234, 0.4)",
                }}
                onMouseEnter={(e) => {
                  if (!(!fromDate || !toDate || loading)) {
                    const target = e.target as HTMLButtonElement;
                    target.style.transform = "translateY(-2px)";
                    target.style.boxShadow =
                      "0 6px 20px rgba(102, 126, 234, 0.5)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!(!fromDate || !toDate || loading)) {
                    const target = e.target as HTMLButtonElement;
                    target.style.transform = "translateY(0)";
                    target.style.boxShadow =
                      "0 4px 15px rgba(102, 126, 234, 0.4)";
                  }
                }}
              >
                {loading ? "🔄 Loading..." : "🔍 Apply Filter"}
              </button>
              <button
                onClick={clearDateFilter}
                disabled={loading}
                style={{
                  width: "100%",
                  padding: "14px 20px",
                  backgroundColor: loading ? "#d1d5db" : "#6b7280",
                  color: "white",
                  border: "none",
                  borderRadius: "12px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: loading ? "not-allowed" : "pointer",
                  transition: "all 0.3s ease",
                  boxShadow: loading
                    ? "none"
                    : "0 4px 15px rgba(107, 114, 128, 0.3)",
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    const target = e.target as HTMLButtonElement;
                    target.style.backgroundColor = "#4b5563";
                    target.style.transform = "translateY(-2px)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loading) {
                    const target = e.target as HTMLButtonElement;
                    target.style.backgroundColor = "#6b7280";
                    target.style.transform = "translateY(0)";
                  }
                }}
              >
                🗑️ Clear
              </button>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div
            style={{
              backgroundColor: "#fef2f2",
              border: "1px solid #fecaca",
              borderRadius: "12px",
              padding: "16px",
              marginBottom: "24px",
            }}
          >
            <p style={{ color: "#dc2626", margin: 0 }}>❌ {error}</p>
          </div>
        )}

        {/* Summary Cards */}
        {summary && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "16px",
              marginBottom: "24px",
            }}
          >
            <div
              style={{
                backgroundColor: "white",
                borderRadius: "12px",
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                padding: "20px",
              }}
            >
              <h3
                style={{
                  fontSize: "12px",
                  fontWeight: "500",
                  color: "#666",
                  textTransform: "uppercase",
                  margin: "0 0 8px 0",
                }}
              >
                💰 Total Price
              </h3>
              <p
                style={{
                  fontSize: "24px",
                  fontWeight: "bold",
                  color: "#3b82f6",
                  margin: 0,
                }}
              >
                {formatCurrency(summary.totalPrice)}
              </p>
            </div>
            <div
              style={{
                backgroundColor: "white",
                borderRadius: "12px",
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                padding: "20px",
              }}
            >
              <h3
                style={{
                  fontSize: "12px",
                  fontWeight: "500",
                  color: "#666",
                  textTransform: "uppercase",
                  margin: "0 0 8px 0",
                }}
              >
                ✅ Paid
              </h3>
              <p
                style={{
                  fontSize: "24px",
                  fontWeight: "bold",
                  color: "#10b981",
                  margin: 0,
                }}
              >
                {formatCurrency(summary.totalPaid)}
              </p>
            </div>
            <div
              style={{
                backgroundColor: "white",
                borderRadius: "12px",
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                padding: "20px",
              }}
            >
              <h3
                style={{
                  fontSize: "12px",
                  fontWeight: "500",
                  color: "#666",
                  textTransform: "uppercase",
                  margin: "0 0 8px 0",
                }}
              >
                ❌ Unpaid
              </h3>
              <p
                style={{
                  fontSize: "24px",
                  fontWeight: "bold",
                  color: "#ef4444",
                  margin: 0,
                }}
              >
                {formatCurrency(summary.totalUnpaid)}
              </p>
            </div>
          </div>
        )}

        {/* Data Display */}
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "12px",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "20px",
              borderBottom: "1px solid #e5e7eb",
              backgroundColor: "#f9fafb",
            }}
          >
            <h2
              style={{
                fontSize: "20px",
                fontWeight: "600",
                color: "#333",
                margin: 0,
              }}
            >
              🏨 Hotel Details
            </h2>
          </div>

          {loading ? (
            <div style={{ textAlign: "center", padding: "48px" }}>
              <div
                style={{
                  display: "inline-block",
                  width: "32px",
                  height: "32px",
                  border: "3px solid #f3f4f6",
                  borderTop: "3px solid #3b82f6",
                  borderRadius: "50%",
                  animation: "spin 1s linear infinite",
                  marginBottom: "16px",
                }}
              ></div>
              <p style={{ color: "#666", margin: 0 }}>Loading data...</p>
            </div>
          ) : excursionsData.length > 0 ? (
            <div>
              {/* Mobile Cards View */}
              <div style={{ display: "block" }}>
                {excursionsData.map((excursion, index) => (
                  <div
                    key={excursion.Hotel}
                    style={{
                      padding: "20px",
                      borderBottom:
                        index < excursionsData.length - 1
                          ? "1px solid #e5e7eb"
                          : "none",
                      backgroundColor: index % 2 === 0 ? "white" : "#f9fafb",
                    }}
                  >
                    <h3
                      style={{
                        fontSize: "18px",
                        fontWeight: "600",
                        color: "#333",
                        margin: "0 0 16px 0",
                      }}
                    >
                      🏨 {excursion.HotelName.trim()}
                    </h3>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns:
                          "repeat(auto-fit, minmax(120px, 1fr))",
                        gap: "16px",
                        marginBottom: "16px",
                      }}
                    >
                      <div>
                        <p
                          style={{
                            fontSize: "12px",
                            fontWeight: "500",
                            color: "#666",
                            textTransform: "uppercase",
                            margin: "0 0 4px 0",
                          }}
                        >
                          💰 Price
                        </p>
                        <p
                          style={{
                            fontSize: "16px",
                            fontWeight: "bold",
                            color: "#3b82f6",
                            margin: 0,
                          }}
                        >
                          {formatCurrency(excursion.Price)}
                        </p>
                      </div>
                      <div>
                        <p
                          style={{
                            fontSize: "12px",
                            fontWeight: "500",
                            color: "#666",
                            textTransform: "uppercase",
                            margin: "0 0 4px 0",
                          }}
                        >
                          📝 Records
                        </p>
                        <p
                          style={{
                            fontSize: "16px",
                            fontWeight: "600",
                            color: "#333",
                            margin: 0,
                          }}
                        >
                          {excursion.RecordCount}
                        </p>
                      </div>
                      <div>
                        <p
                          style={{
                            fontSize: "12px",
                            fontWeight: "500",
                            color: "#666",
                            textTransform: "uppercase",
                            margin: "0 0 4px 0",
                          }}
                        >
                          ✅ Paid
                        </p>
                        <p
                          style={{
                            fontSize: "16px",
                            fontWeight: "bold",
                            color: "#10b981",
                            margin: 0,
                          }}
                        >
                          {formatCurrency(excursion.Paid)}
                        </p>
                      </div>
                      <div>
                        <p
                          style={{
                            fontSize: "12px",
                            fontWeight: "500",
                            color: "#666",
                            textTransform: "uppercase",
                            margin: "0 0 4px 0",
                          }}
                        >
                          ❌ Unpaid
                        </p>
                        <p
                          style={{
                            fontSize: "16px",
                            fontWeight: "bold",
                            color: "#ef4444",
                            margin: 0,
                          }}
                        >
                          {formatCurrency(excursion.Unpaid)}
                        </p>
                      </div>
                    </div>

                    <div
                      style={{
                        paddingTop: "12px",
                        borderTop: "1px solid #e5e7eb",
                        fontSize: "14px",
                        color: "#666",
                      }}
                    >
                      📅 <strong>Period:</strong>{" "}
                      {formatDate(excursion.FirstDate)} -{" "}
                      {formatDate(excursion.LastDate)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "48px" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>📋</div>
              <p style={{ color: "#666", fontSize: "18px", margin: 0 }}>
                No data available
              </p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Excursions;
