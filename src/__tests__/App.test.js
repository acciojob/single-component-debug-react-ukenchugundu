import React from "react";
import { cleanup, render } from "@testing-library/react";
import App from "../components/App";

afterEach(cleanup);

describe("App component", () => {
  test("renders #main with the required paragraph inside #root", () => {
    document.body.innerHTML = '<div id="root"></div>';
    const root = document.getElementById("root");
    require("../index");

    const mainDiv = root.querySelector("#main");
    const paragraph = mainDiv && mainDiv.querySelector("p");

    expect(mainDiv).not.toBeNull();
    expect(paragraph).not.toBeNull();
    expect(paragraph.textContent).toBe(
      "Now I can render any React component on any DOM node I want using ReactDOM.render"
    );
  });

  test("exports App as a default functional component", () => {
    expect(typeof App).toBe("function");
    const { container } = render(<App />);
    const mainDiv = container.querySelector("#main");
    expect(mainDiv).not.toBeNull();
    expect(mainDiv.querySelector("p").textContent).toBe(
      "Now I can render any React component on any DOM node I want using ReactDOM.render"
    );
  });
});
