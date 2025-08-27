import styled from "styled-components";
import styles from "../style.module.css";
import React from "react";

const ResponsiveWrapper = styled.div`
  @media (max-width: 768px) {
    background-color: Black;
  }
`;

const Header = () => {
  return (
    <ResponsiveWrapper className={styles.header}>
      <div>TodoApp</div>
    </ResponsiveWrapper>
  );
};
export default Header;
