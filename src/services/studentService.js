import api from "./api";

const studentService = {
  // Retrieve paginated students
  getStudents: async (page = 1) => {
    const response = await api.get("/students", {
      params: { page },
    });

    return response.data;
  },

  // Retrieve one student
  getStudent: async (id) => {
    const response = await api.get(`/students/${id}`);

    return response.data.data;
  },
};

export default studentService;
