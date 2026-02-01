import { Children } from "react";

function Button({ content, Children }) {
  let themeColor;
  if (content === "cancel") {
    themeColor = "red";
  } else if (content === "continue") {
    themeColor = "green";
  } else {
    console.log("Error");
  }
  return (
    <>
      <div>
        <button
          style={{
            border: "2px solid",
            color: themeColor,
            backgroundColor: "white",
            borderColor: themeColor,
            borderRadius: 4,
            padding: 16,
            margin: 4,
          }}
        >
          {Children}
        </button>
      </div>
    </>
  );
}
export default Button;
