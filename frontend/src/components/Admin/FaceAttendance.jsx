import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import axios from "axios";
import {
  Button,
  Container,
  TextField,
  Typography,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

const FaceAttendance = () => {
  const videoRef = useRef();
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [childId, setChildId] = useState("");
  const [childName, setChildName] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [attendanceHistory, setAttendanceHistory] = useState([]);

  // Load models + webcam
  useEffect(() => {
    const loadModels = async () => {
      await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
      await faceapi.nets.faceLandmark68Net.loadFromUri("/models");
      await faceapi.nets.faceRecognitionNet.loadFromUri("/models");
      setModelsLoaded(true);
    };

    loadModels();
    navigator.mediaDevices
      .getUserMedia({ video: {} })
      .then((stream) => (videoRef.current.srcObject = stream))
      .catch((err) => console.error("Error accessing webcam:", err));
  }, []);

  // Fetch child name when childId changes
  useEffect(() => {
    if (!childId) {
      setChildName("");
      return;
    }

    
      const fetchChildName = async () => {
        if (!childId) return;
    
        try {
          const res = await axios.get(`http://localhost:5000/child/${childId}`); ;
          console.log("Child fetch response:", res.data);
          setChildName(res.data.name || "");
        } catch (err) {
          setChildName("");
          console.error("Failed to fetch child details:", err);
        }
      };
    
      fetchChildName();
    }, [childId]);
    

  const handleRegisterFace = async () => {
    if (!childId) return alert("Please enter a Child ID");

    const detections = await faceapi
      .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
      .withFaceLandmarks()
      .withFaceDescriptor();

    if (!detections) return alert("No face detected. Please try again.");

    const descriptor = Array.from(detections.descriptor);
    const childFaces = JSON.parse(localStorage.getItem("child_faces")) || [];

    const existingMatch = childFaces.find((f) => {
      if (!f.descriptor || f.descriptor.length !== descriptor.length) return false;
      const dist = faceapi.euclideanDistance(descriptor, f.descriptor);
      return dist < 0.5 && f.childId !== childId;
    });

    if (existingMatch) {
      return alert(`❌ This face is already registered for Child ID: ${existingMatch.childId}`);
    }

    const existingIndex = childFaces.findIndex((f) => f.childId === childId);
    const newFace = {
      childId,
      descriptor,
      registeredAt: new Date().toISOString().split("T")[0],
    };

    if (existingIndex !== -1) {
      childFaces[existingIndex] = newFace;
    } else {
      childFaces.push(newFace);
    }

    localStorage.setItem("child_faces", JSON.stringify(childFaces));
    alert(`Face registered successfully for ${childName || childId}!`);
  };

  const handleMarkAttendance = async () => {
    if (!childId) return alert("Please enter a Child ID");

    const detections = await faceapi
      .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
      .withFaceLandmarks()
      .withFaceDescriptor();

    if (!detections) return alert("No face detected. Please try again.");

    const descriptor = detections.descriptor;
    const childFaces = JSON.parse(localStorage.getItem("child_faces")) || [];
    const attendance = JSON.parse(localStorage.getItem("attendance")) || {};

    const today = new Date().toISOString().split("T")[0];

    if (attendance[childId]?.includes(today)) {
      return alert("✅ Attendance already marked today for " + (childName || childId));
    }

    const matchingFace = childFaces.find((f) => {
      if (!f.descriptor || f.descriptor.length !== descriptor.length) return false;
      const dist = faceapi.euclideanDistance(descriptor, f.descriptor);
      return dist < 0.5;
    });

    if (!matchingFace) {
      return alert("Face not recognized. Please try again or re-register.");
    }

    if (matchingFace.childId !== childId) {
      return alert(
        `Face does not match entered Child ID. Detected match for: ${matchingFace.childId}`
      );
    }

    if (!attendance[childId]) attendance[childId] = [];
    attendance[childId].push(today);
    localStorage.setItem("attendance", JSON.stringify(attendance));

    alert(`✅ Attendance marked successfully for ${childName || childId}`);
  };

  const handleViewAttendanceHistory = () => {
    const childFaces = JSON.parse(localStorage.getItem("child_faces")) || [];
    const attendanceData = JSON.parse(localStorage.getItem("attendance")) || {};

    const childFace = childFaces.find((face) => face.childId === childId);
    if (!childFace || !childFace.registeredAt) {
      return alert("No face registration date found for this Child ID.");
    }

    const startDate = new Date(childFace.registeredAt);
    const today = new Date();
    const history = [];

    for (let d = new Date(startDate); d <= today; d.setDate(d.getDate() + 1)) {
      const dateStr = d.toISOString().split("T")[0];
      const status = attendanceData[childId]?.includes(dateStr)
        ? "Present ✅"
        : "Absent ❌";
      history.push({ date: dateStr, status });
    }

    setAttendanceHistory(history);
    setOpenDialog(true);
  };

  return (
    <Container>
      <Typography variant="h5" align="center" gutterBottom>
        🧠 Smart Face Attendance
      </Typography>

      <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
        <video
          ref={videoRef}
          autoPlay
          muted
          width="350"
          height="250"
          style={{ borderRadius: "8px", marginBottom: "1rem" }}
        />

        <TextField
          label="Enter Child ID"
          variant="outlined"
          value={childId}
          onChange={(e) => setChildId(e.target.value)}
        />

        {childName && (
          <Typography variant="subtitle2" color="textSecondary">
            👶 Name: {childName}
          </Typography>
        )}

        <Box display="flex" gap={2} flexWrap="wrap" justifyContent="center">
          <Button
            variant="contained"
            color="warning"
            onClick={handleRegisterFace}
          >
            🧒 REGISTER FACE
          </Button>

          <Button
            variant="contained"
            color="success"
            onClick={handleMarkAttendance}
          >
            ✅ MARK ATTENDANCE
          </Button>

          <Button
            variant="outlined"
            color="primary"
            onClick={handleViewAttendanceHistory}
          >
            📜 View Attendance History
          </Button>
        </Box>
      </Box>

      {/* Attendance History Modal */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          📜 Attendance History for {childName ? `${childName} (${childId})` : childId}
        </DialogTitle>
        <DialogContent dividers>
          {attendanceHistory.length === 0 ? (
            <Typography>No attendance records found.</Typography>
          ) : (
            <List>
              {attendanceHistory.map((record) => (
                <ListItem key={record.date}>
                  <ListItemText
                    primary={record.date}
                    secondary={record.status}
                    secondaryTypographyProps={{
                      style: {
                        color: record.status === "Present ✅" ? "green" : "red",
                      },
                    }}
                  />
                </ListItem>
              ))}
            </List>
          )}
        </DialogContent>
      </Dialog>
    </Container>
  );
};

export default FaceAttendance;
