const customStyles = {
  control: (provided, state) => ({
    ...provided,
    borderRadius: "6px", // Border radius
    fontSize: "13px", // Font size
    padding: "3.5px 3.5px", // Padding
    borderColor: state.isFocused ? "#23CE6B" : "#ced4da", // Border color on focus
    boxShadow: state.isFocused ? "0 0 5px #23CE6B" : "none",
    "&:hover": {
      borderColor: "#23CE6B",
    },
  }),
  menu: (provided) => ({
    ...provided,
    borderRadius: "10px", // Border radius for dropdown
    border: "1px solid #ced4da", // Border
    padding: "10px", // Padding inside the dropdown
    backgroundColor: "white", // Background color
    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)", // Optional: Adds a soft shadow
  }),
  menuList: (provided) => ({
    ...provided,
    padding: "10px", // Padding inside the menu list
  }),
  option: (provided, state) => ({
    ...provided,
    fontSize: "13px", // Font size for options
    backgroundColor: state.isSelected
      ? "#007bff"
      : state.isFocused
      ? "#e9ecef"
      : "white",
    color: state.isSelected ? "white" : "black",
    borderRadius: "5px", // Slight rounding for each option
    padding: "10px", // Padding inside each option
    "&:hover": {
      backgroundColor: "#e9ecef",
    },
  }),
};

export default customStyles;
