// const heading = React.createElement("h1", {id: "heading"}, "Hello World from my React");
const heading = React.createElement(
  "div",
  { id: "parent" }, [React.createElement("div", { id: "child1" }, [
    React.createElement("h1", { id: "heading" }, "Hello I am H1"),
    React.createElement("h2", { id: "heading" }, "Hello I am H2"),
  ]), React.createElement("div", { id: "child2" }, [
    React.createElement("h1", { id: "heading" }, "Hello I am H1"),
    React.createElement("h2", { id: "heading" }, "Hello I am H2"),
  ])]
  
);

//jsx for clean coding.
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(heading);
