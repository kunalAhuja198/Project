
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useStudentStore } from "./useStudentStore";

export default function StudentsApp() {
    const navigate = useNavigate();

    const {
        students,
        loading,
        getRecords,
        deleteRecord
    } = useStudentStore();

    useEffect(() => {
        getRecords();
    }, [getRecords]);

    function logout() {
        navigate("/logout");
    }

    function addRecord() {
        navigate("/add");
    }

    function updateRecord(id) {
        navigate(`/update/${id}`);
    }

    return (
        <div className="hf bg20">

            {/* Dashboard test heading */}
            <h1>Students Dashboard Loaded</h1>

            {/* Navbar */}
            <nav className="bg50 fxc jsb p3">
                <div>LOGO</div>
                <button onClick={logout}>Logout</button>
            </nav>

            {/* Student Records */}
            <div className="p2" style={{ width: "600px" }}>

                <div className="fxc jsb">
                    <h3>Student Examination Result</h3>

                    <button
                        onClick={addRecord}
                        className="bg50 mb1"
                    >
                        Add Record
                    </button>
                </div>

                {/* Table Heading */}
                <div
                    className="fx p1 b1 br2 bg72"
                    style={{
                        textAlign: "left",
                        color: "skyblue"
                    }}
                >
                    <span>Section</span>
                    <span>ID</span>
                    <span className="sp15">Name</span>
                    <span>Marks</span>
                    <span>Actions</span>
                </div>

                {/* Loading */}
                {loading && <h3>Loading students...</h3>}

                {/* Student Data */}
                {!loading && (students || []).map((student) => (
                    <div
                        key={student.id}
                        className="fx p1 bg71 mt1"
                        style={{
                            textAlign: "center",
                            alignItems: "center"
                        }}
                    >
                        <span>{student.section}</span>

                        <span>{student.roll_number}</span>

                        <span className="sp15">
                            {student.name}
                        </span>

                        <span>{student.marks}</span>

                        <span>
                            <button
                                onClick={() => updateRecord(student.id)}
                                className="bg50 btn1"
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => deleteRecord(student.id)}
                                className="bg31 btn1 ml2"
                            >
                                Delete
                            </button>
                        </span>
                    </div>
                ))}

                {!loading && students.length === 0 && (
                    <h3>No student records found.</h3>
                )}

            </div>
        </div>
    );
}
