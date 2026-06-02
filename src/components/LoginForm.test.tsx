import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginForm } from "./LoginForm";
/*Write LoginForm.test.tsx covering these cases:

 Submitting with valid email + password calls onSubmit with the right values
 Submitting with an invalid email (no @) does NOT call onSubmit
 Submitting with an invalid email shows "Invalid email" on screen
 After a failed submit, fixing the email and submitting again calls onSubmit
Use @testing-library/react and @testing-library/user-event. Use userEvent, not fireEvent.
*/
const WRONG_EMAIL = "wrong-email";
const VALID_EMAIL = "test@example.com";
const PASSWORD = "password";
const login = async (email: string, password: string, onSubmit = vi.fn()) => {
  render(<LoginForm onSubmit={onSubmit} />);
  const emailInput = screen.getByPlaceholderText("Email");
  await userEvent.type(emailInput, email);
  const passwordInput = screen.getByPlaceholderText("Password");
  await userEvent.type(passwordInput, password);
  const submitButton = screen.getByText("Login");
  await userEvent.click(submitButton);
  return onSubmit;
};
describe("LoginForm", () => {
  it("renders the form", () => {
    render(<LoginForm onSubmit={() => {}} />);
    expect(screen.getByText("Login")).toBeInTheDocument();
  });
});
describe("LoginForm", async () => {
  it("Submitting with valid email + password calls onSubmit with the right values", async () => {
    const handler = await login(VALID_EMAIL, PASSWORD);
    expect(handler).toHaveBeenCalledWith({
      email: VALID_EMAIL,
      password: PASSWORD,
    });
  });
});

describe("LoginForm", () => {
  it("Submitting with an invalid email (no @) does NOT call onSubmit and show error message", async () => {
    const handler = await login(WRONG_EMAIL, PASSWORD);
    expect(handler).not.toHaveBeenCalled();
    expect(screen.getByText("Invalid email")).toBeInTheDocument();
  });
});
describe("LoginForm", () => {
  it(" After a failed submit, fixing the email and submitting again calls onSubmit", async () => {
    const handler = await login(WRONG_EMAIL, PASSWORD);
    expect(handler).not.toHaveBeenCalled();
    expect(screen.getByText("Invalid email")).toBeInTheDocument();

    // Fix email and submit again
    const emailInput = screen.getByPlaceholderText("Email");
    await userEvent.clear(emailInput);
    await userEvent.type(emailInput, VALID_EMAIL);
    const submitButton = screen.getByText("Login");
    await userEvent.click(submitButton);

    expect(handler).toHaveBeenCalledWith({
      email: VALID_EMAIL,
      password: PASSWORD,
    });
  });
});
