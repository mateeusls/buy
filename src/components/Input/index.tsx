import { TextInput, TextInputProps } from "react-native";
import { styles } from "./styles";

export interface InputProps extends TextInputProps {}

export function Input({ ...rest }: InputProps) {
  return (
    <TextInput
      style={styles.container}
      placeholderTextColor="#74798B"
      {...rest}
    />
  );
}
