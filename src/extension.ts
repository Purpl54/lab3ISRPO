import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
	vscode.window.showInformationMessage('C++ Helper успешно запущен!');
	console.log('Расширение "my-first-extension" активировано');

	const disposable = vscode.commands.registerCommand('my-first-extension', () => {
		vscode.window.showInformationMessage('Это уведомление от расширения');
		vscode.window.showInformationMessage('Hello World from my-first-extension !');
	});

	let helloWorld = vscode.commands.registerCommand('cpphelper.hello', () => {
		const editor = vscode.window.activeTextEditor;

		if (editor) {
			editor.insertSnippet(new vscode.SnippetString(
				'#include <iostream>\n\nusing namespace std;\n\nint main()\n{\n    cout << "Good morning, World!" << endl;\n    return 0;\n}'
			));
		}
	});

	let addCout = vscode.commands.registerCommand('cpphelper.cout', () => {
		const editor = vscode.window.activeTextEditor;

		if (editor) {
			editor.insertSnippet(new vscode.SnippetString('cout << "";'));
		}
	});

	let addCin = vscode.commands.registerCommand('cpphelper.cin', () => {
		const editor = vscode.window.activeTextEditor;

		if (editor) {
			editor.insertSnippet(new vscode.SnippetString('cin >> ;'));
		}
	});

	context.subscriptions.push(disposable);
	context.subscriptions.push(helloWorld);
	context.subscriptions.push(addCout);
	context.subscriptions.push(addCin);
}

export function deactivate() {
	console.log('Расширение "my-first-extension" деактивировано');
}
