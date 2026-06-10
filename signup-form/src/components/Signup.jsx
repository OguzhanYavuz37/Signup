import { useState, useEffect } from "react";
//kontrol kodları harici olarak değil burada bulunuyor.
const validateEmail = (email) => {
  return /\S+@\S+\.\S+/.test(email);
};

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState([]);

  useEffect(() => {
    const newErrors = [];
    if (email && !validateEmail(email)) {
      newErrors.push("Geçerli bir email giriniz");
    }
    if (password && password.length < 6) {
      newErrors.push("Şifre en az 6 karakter olmalıdır");
    }
    setErrors(newErrors);
  }, [email, password]);
  const isValid = validateEmail(email) && password.length >= 6 && terms;

  return (
    <form>
      <input
        data-cy="email-input"
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        data-cy="password-input"
        type="password"
        placeholder="Şifre"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <label>
        <input
          data-cy="terms-checkbox"
          type="checkbox"
          checked={terms}
          onChange={(e) => setTerms(e.target.checked)}
        />
        Kullanım şartlarını kabul ediyorum
      </label>

      {errors.map((err) => (
        <p key={err}>{err}</p>
      ))}

      <button data-cy="submit-button" disabled={!isValid}>
        Kayıt Ol
      </button>
    </form>
  );
}
