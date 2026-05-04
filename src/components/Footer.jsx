import Container from "./Container";

function Footer({ name }) {
  return (
    <footer className="border-t border-stone-200 dark:border-slate-800">
      <Container className="py-6">
        <p className="text-sm text-stone-500 dark:text-slate-400">
          &copy; {new Date().getFullYear()} {name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}

export default Footer;
