export function parseCommandLineArguments(value: string): string[] {
  const args: string[] = [];
  let argument = '';
  let quote: '"' | "'" | undefined;
  let argumentStarted = false;

  const pushArgument = () => {
    if (argumentStarted) {
      args.push(argument);
      argument = '';
      argumentStarted = false;
    }
  };

  for (let i = 0; i < value.length; i++) {
    const character = value[i];

    if (character === '\\' && quote !== "'") {
      const nextCharacter = value[i + 1];
      const escapesNextCharacter =
        nextCharacter !== undefined &&
        (quote === '"'
          ? nextCharacter === '"' || nextCharacter === '\\'
          : /\s|["'\\]/.test(nextCharacter));

      if (escapesNextCharacter) {
        argument += nextCharacter;
        argumentStarted = true;
        i++;
      } else {
        argument += character;
        argumentStarted = true;
      }
      continue;
    }

    if (quote !== undefined) {
      if (character === quote) {
        quote = undefined;
      } else {
        argument += character;
      }
      argumentStarted = true;
      continue;
    }

    if (character === '"' || character === "'") {
      quote = character;
      argumentStarted = true;
    } else if (/\s/.test(character)) {
      pushArgument();
    } else {
      argument += character;
      argumentStarted = true;
    }
  }

  if (quote !== undefined) {
    throw new SyntaxError('Unterminated quote in additional command-line parameters');
  }

  pushArgument();
  return args;
}
