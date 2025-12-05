import useThemeCustom from "../../hooks/useThemeCustom";
import FooterLinks from "../FooterLinks";
import ApiSection from "../ApiSection";
import useStyles from "./ApiFormStyles";

const ApiForm = () => {
  const { desktopMatch } = useThemeCustom();
  const classes = useStyles();
  return (
    <div className={classes.apiFormRoot}>
      <ApiSection />
      {desktopMatch && <FooterLinks />}
    </div>
  );
};

export default ApiForm;