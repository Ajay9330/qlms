import React, { useState, useRef } from "react";
import * as XLSX from "xlsx";
import adminService from "../services/adminService";

const BulkUserUploadExcel = () => {
  const [file, setFile] = useState(null);
  const [parsedUsers, setParsedUsers] = useState([]);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [uploadResults, setUploadResults] = useState({});
  const [summary, setSummary] = useState(null);
  const fileInputRef = useRef(null);

  // Handle file selection and parsing
  const handleFileChange = (e) => {
    setError("");
    setParsedUsers([]);
    setUploaded(false);
    setUploadResults({});
    setSummary(null);
    const selectedFile = e.target.files[0];
    setFile(selectedFile);

    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        const arrayBuffer = evt.target.result;
        const wb = XLSX.read(arrayBuffer, { type: "array" });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws, { header: 1 });

        // Expecting first row as headers: email, password, role
        const headers = data[0];
        const emailIdx = headers.findIndex((h) => h.toLowerCase() === "email");
        const passwordIdx = headers.findIndex((h) => h.toLowerCase() === "password");
        const roleIdx = headers.findIndex((h) => h.toLowerCase() === "role");

        if (emailIdx === -1 || passwordIdx === -1 || roleIdx === -1) {
          setError("Excel must have 'email', 'password', and 'role' columns.");
          return;
        }

        const users = [];
        for (let i = 1; i < data.length; i++) {
          const row = data[i];
          if (row[emailIdx] && row[passwordIdx] && row[roleIdx]) {
            users.push({
              email: row[emailIdx],
              password: row[passwordIdx],
              role: row[roleIdx].toLowerCase().trim(), // normalize
            });
          }
        }
        if (users.length === 0) {
          setError("No valid users found in the file.");
        } else {
          setParsedUsers(users);
        }
      };
      reader.readAsArrayBuffer(selectedFile);
    }
  };

  // Send parsed users to backend and handle per-user results
  const handleUpload = async () => {
    setUploading(true);
    setError("");
    setUploadResults({});
    setSummary(null);
    try {
      const result = await adminService.bulkRegisterUsers(parsedUsers);
      // result is expected to be an object with .results, .successCount, .failureCount, .message
      const statusMap = {};
      if (result && Array.isArray(result.results)) {
        result.results.forEach((userRes) => {
          statusMap[userRes.email] = {
            status: userRes.status,
            message: userRes.message,
          };
        });
      }
      setUploadResults(statusMap);
      setSummary({
        message: result.message,
        successCount: result.successCount,
        failureCount: result.failureCount,
      });
      setUploaded(true);
    } catch (err) {
      setError(err.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  // Delete a user from the table
  const handleDelete = (index) => {
    setParsedUsers((prev) => prev.filter((_, i) => i !== index));
    setUploadResults((prevResults) => {
      const newResults = { ...prevResults };
      const email = parsedUsers[index]?.email;
      if (email) delete newResults[email];
      return newResults;
    });
  };

  // Clear everything
  const handleClear = () => {
    setFile(null);
    setParsedUsers([]);
    setError("");
    setUploaded(false);
    setUploadResults({});
    setSummary(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="p-4 border rounded w-full mx-auto bg-base-100 shadow">
      <h2 className="text-xl font-bold mb-4">Bulk User Upload (Excel)</h2>
      <div className="flex flex-col sm:flex-row gap-2 mb-4 items-center">
        <input
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFileChange}
          className="file-input file-input-neutral"
          ref={fileInputRef}
        />
        <button
          className="btn btn-primary"
          disabled={!parsedUsers.length || uploading || uploaded}
          onClick={handleUpload}
        >
          {uploading ? "Uploading..." : uploaded ? "Uploaded!" : "Upload"}
        </button>
        <button
          className="btn btn-secondary"
          type="button"
          onClick={handleClear}
          disabled={uploading}
        >
          Clear
        </button>
      </div>
      {error && <div className="text-red-600 mb-2">{error}</div>}

      {summary && (
        <div className="mb-2">
          <span className="font-semibold">{summary.message}</span>
          <span className="ml-4 text-success">Success: {summary.successCount}</span>
          <span className="ml-2 text-error">Failed: {summary.failureCount}</span>
        </div>
      )}

      {parsedUsers.length > 0 && (
        <div className="mb-2">
          <strong>Preview Table:</strong>
          <div className="overflow-x-auto h-[500px]">
            <table className="table table-zebra w-full mt-2">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Email</th>
                  <th>Password</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {parsedUsers.map((user, idx) => {
                  const result = uploadResults[user.email];
                  return (
                    <tr key={idx}>
                      <td>{idx + 1}</td>
                      <td>{user.email}</td>
                      <td>{user.password}</td>
                      <td>{user.role}</td>
                      <td>
                        {uploaded && result ? (
                          result.status === "success" ? (
                            <span className="badge badge-success">{result.message}</span>
                          ) : (
                            <span className="badge badge-error">{result.message}</span>
                          )
                        ) : (
                          ""
                        )}
                      </td>
                      <td>
                        <button
                          className="btn btn-error btn-xs"
                          onClick={() => handleDelete(idx)}
                          disabled={uploading}
                        >
                          <span className="material-symbols-outlined">
                            delete
                          </span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default BulkUserUploadExcel;
