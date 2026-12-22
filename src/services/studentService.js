import api from "./api";

const studentService = {
  // Retrieve students with pagination and search
  getStudents: async (page = 1, search = "") => {
    const response = await api.get("/students", {
      params: {
        page,
        ...(search ? { search } : {}),
      },
    });

    return response.data;
  },

  // Retrieve one student
  getStudent: async (id) => {
    const response = await api.get(`/students/${id}`);

    return response.data.data;
  },

  // Create student
  createStudent: async (studentData) => {
    const response = await api.post("/students", studentData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data.data;
  },

  updateStudent: async (id, studentData) => {
    const response = await api.post(`/students/${id}`, studentData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data.data;
  },
};

export default studentService;
