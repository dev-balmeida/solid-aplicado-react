import Input, { InputProps } from "../Input";
import styles from "./IconInput.module.css";

type IconInputProps = {
  children: React.ReactNode;
} & InputProps;

const IconInput = ({ children, ...props }: IconInputProps) => {
  return (
    <div className={styles.iconInputContainer}>
      <Input {...props} />
      <div className={styles.iconContainer}>{children}</div>
    </div>
  );
};

export default IconInput;
