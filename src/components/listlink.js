import React from "react";
import PropTypes from "prop-types";
import styled from "styled-components";
import { Link } from "gatsby";
import A from "./A";

import { FormattedMessage } from "react-intl";

const ListLink = ({ menu, langKey }) => {
  const links = menu.map((item) => {
    const isExternal = item.slug.startsWith("http");
    const href = isExternal ? item.slug : `/${langKey}${item.slug}`;
    return (
      <FormattedMessage key={item.label} id={item.label}>
        {(label) => (
          <Li key={item.label}>
            {isExternal ? (
              <ExternalLink href={href}>{label}</ExternalLink>
            ) : (
              <MenuLink to={href}>{label}</MenuLink>
            )}
          </Li>
        )}
      </FormattedMessage>
    );
  });

  return (
    <nav>
      <ul>{links}</ul>
    </nav>
  );
};

const Li = styled.li`
  display: inline-block;
`;

const MenuLink = styled(Link)`
  padding: 10px;
  color: mintcream;
  font-weight: bolder;
`;

const ExternalLink = styled(A)`
  padding: 10px;
  color: mintcream;
  font-weight: bolder;
`;

ListLink.propTypes = {
  menu: PropTypes.array,
  langKey: PropTypes.string,
};

export default ListLink;
