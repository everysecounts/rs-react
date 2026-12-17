interface ErrorTestComponentProps {
  shouldThrow: boolean;
}

function ErrorTestComponent({ shouldThrow }: ErrorTestComponentProps) {
  if (shouldThrow) {
    throw new Error('Test error: Error Boundary demonstration.');
  }

  return null;
}

export { ErrorTestComponent };
