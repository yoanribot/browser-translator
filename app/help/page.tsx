export default function Help() {
  return (
    <main>
      <h2 className="mb-4 text-4xl font-extrabold">
        Here some google material icons from:
      </h2>
      <p>
        {" "}
        From:
        <a href="https://fonts.google.com/icons?selected=Material+Symbols+Outlined:home:FILL@0;wght@400;GRAD@0;opsz@24&icon.size=24&icon.color=%23e3e3e3">
          Google Fonts Icons
        </a>
      </p>
      <span className="material-symbols-outlined">add</span>

      <h2 className="mb-4 text-4xl font-extrabold">
        Here testing fonts configuration
      </h2>

      <p className="font-primary">This text should be in Oswald font.</p>
      <p>This text should be the default font.</p>
    </main>
  );
}
