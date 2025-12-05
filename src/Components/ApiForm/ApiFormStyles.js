import { makeStyles } from "@material-ui/styles";

const useStyles = makeStyles(() => ({
  apiFormRoot: {
    display: "flex",
    flexFlow: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "calc(100% - 96px)",
  },
}));

export default useStyles;
