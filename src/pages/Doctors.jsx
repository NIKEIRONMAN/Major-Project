import React, { useCallback, useEffect, useState } from "react";
import DoctorCard from "../components/DoctorCard";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import "../styles/doctors.css";
import fetchData from "../helper/apiCall";
import Loading from "../components/Loading";
import Empty from "../components/Empty";

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAllDocs = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await fetchData(`/doctor/getalldoctors`);
      if (!Array.isArray(data)) {
        throw new Error("Unexpected response from the server");
      }
      setDoctors(data);
    } catch (requestError) {
      const details =
        requestError instanceof Error ? ` (${requestError.message})` : "";
      setError(
        `We couldn't load the doctors${details}. Check that REACT_APP_SERVER_DOMAIN points to your backend and that the backend is running, then try again.`
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllDocs();
  }, [fetchAllDocs]);

  return (
    <>
      <Navbar />
      {loading && <Loading />}
      {!loading && (
        <section className="container doctors">
          <h2 className="page-heading">Our Doctors</h2>
          {error ? (
            <div className="doctors-error" role="alert">
              <p>{error}</p>
              <button className="btn" onClick={fetchAllDocs}>
                Try again
              </button>
            </div>
          ) : doctors.length > 0 ? (
            <div className="doctors-card-container">
              {doctors.map((ele) => {
                return (
                  <DoctorCard
                    ele={ele}
                    key={ele._id}
                  />
                );
              })}
            </div>
          ) : (
            <Empty />
          )}
        </section>
      )}
      <Footer />
    </>
  );
};

export default Doctors;
