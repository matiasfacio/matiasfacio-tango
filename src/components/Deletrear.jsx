import React, { useState, useEffect } from "react";
import styled from "styled-components";

const TEXT = "Tango Argentino";
const SPEED = 50;

const Deletrear = () => {
  const [finalString, setFinalString] = useState("");

  useEffect(() => {
    let count = 0;
    const id = setInterval(() => {
      count += 1;
      setFinalString(TEXT.slice(0, count));
      if (count === TEXT.length) clearInterval(id);
    }, SPEED);
    return () => clearInterval(id);
  }, []);

  return <Letter>{finalString}</Letter>;
};

export default Deletrear;

const Letter = styled.p`
  font-size: clamp(1.5rem, 4vw, 2rem);
  text-align: center;
  color: var(--secondary-color);
  font-family: sans-serif;
`;
