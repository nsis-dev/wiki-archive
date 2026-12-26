# Glossary

<table>
<tbody>
<tr>
<td></td>
<td><p><strong>Glossary to assist newbies understand the NSIS User Manual</strong> (v2.38 on 8/29/08)</p></td>
</tr>
<tr>
<td style="border: 1px solid #a2a9b1"><p><strong>Attribute:</strong></p></td>
<td style="border: 1px solid #a2a9b1"><p>Command that configures your installer's general behavior (unlike an Instruction): <code>AutoCloseWindow true</code>. Unless it's a Compiler Flag, it's not Section or Function specific and so is specified outside them</p></td>
</tr>
<tr>
<td style="border: 1px solid #a2a9b1"><p><strong>Callback:</strong></p></td>
<td style="border: 1px solid #a2a9b1"><p>A Function called by the installer at certain points in the install, eg, <code>.onInit</code> is called when the installer is nearly finished initializing</p></td>
</tr>
<tr>
<td style="border: 1px solid #a2a9b1"><p><strong>Command:</strong></p></td>
<td style="border: 1px solid #a2a9b1"><p>Any non-comment line (possibly \-extended), ie, Compile Time Commands, Attributes (and Compiler Flags), Instructions, and commands related to the definition of Functions, Pages, Sections, and Variables</p></td>
</tr>
<tr>
<td style="border: 1px solid #a2a9b1"><p><strong>Comment:</strong></p></td>
<td style="border: 1px solid #a2a9b1"><p>Text enclosed in /* ... */ or prefixed with ; or #</p></td>
</tr>
<tr>
<td style="border: 1px solid #a2a9b1"><p><strong>Compile Time Command:</strong></p></td>
<td style="border: 1px solid #a2a9b1"><p>Always starts with a bang, eg,</p>
<p><pre><code class="language-text">!ifdef VERSION &amp; NOVERSION&#10;  !error "Warning compile-person: both VERSION and NOVERSION are defined"&#10;!endif</code></pre></p></td>
</tr>
<tr>
<td style="border: 1px solid #a2a9b1"><p><strong>Compiler Flag:</strong></p></td>
<td style="border: 1px solid #a2a9b1"><p>An Attribute that "affect[s] how the compiler generates code and compresses data": <code>SetCompressor zlib</code></p></td>
</tr>
<tr>
<td style="border: 1px solid #a2a9b1"><p><strong>Constant:</strong></p></td>
<td style="border: 1px solid #a2a9b1"><p>A case-insensitive, read-only variable with built-in value. Dereferenced as a variable: $EXEPATH</p></td>
</tr>
<tr>
<td style="border: 1px solid #a2a9b1"><p><strong>Define:</strong></p></td>
<td style="border: 1px solid #a2a9b1"><p>A symbol defined at runtime by NSIS (a Predefine), by <code>!define</code>, or by /D at the command line. Dereferenced with $ and curly brackets: ${VERSION}</p></td>
</tr>
<tr>
<td style="border: 1px solid #a2a9b1"><p><strong>File Instruction:</strong></p></td>
<td style="border: 1px solid #a2a9b1"><p>includes the named file(s) in the installer's data block at compile time for extraction to the /oname or SetOutPath folder at run time. (This is included here as hopefully an improvement to "Adds file(s) to be extracted to the current output path")</p></td>
</tr>
<tr>
<td style="border: 1px solid #a2a9b1"><p><strong>Function:</strong></p></td>
<td style="border: 1px solid #a2a9b1"><p>A user-created block of commands called explicitly (user function) or automatically (Callback)</p></td>
</tr>
<tr>
<td style="border: 1px solid #a2a9b1"><p><strong>Installer:</strong></p></td>
<td style="border: 1px solid #a2a9b1"><p>A wizard that MakeNSIS.exe compiles from a script</p></td>
</tr>
<tr>
<td style="border: 1px solid #a2a9b1"><p><strong>Instruction:</strong></p></td>
<td style="border: 1px solid #a2a9b1"><p>A Function or Section command executed when your installer is run, eg, <code>FileClose $0</code></p></td>
</tr>
<tr>
<td style="border: 1px solid #a2a9b1"><p><strong>Page:</strong></p></td>
<td style="border: 1px solid #a2a9b1"><p>The <code>Page</code> family of commands typically specify either <code>Page custom </code><em><code>creator_function</code></em><code> </code><em><code>leave_function</code></em> or one of the internal page types, which are <code>license</code>, <code>components</code> (to select), <code>directory</code> (of installation), <code>instfiles</code> (where, installer configuration complete, the Sections are executed), <code>uninstConfirm</code>. These differ in some behaviors (e.g., <code>Section</code>s define components for the <code>components</code> page only) and the attributes that effect them. <code>LicenseText</code>'s setting, if any, is only used on the <code>license</code> page, for example</p></td>
</tr>
<tr>
<td style="border: 1px solid #a2a9b1"><p><strong>Plug-in:</strong></p></td>
<td style="border: 1px solid #a2a9b1"><p>A DLL file called using form <code>DLLName::FunctionName "param1" "param2" "param3"</code></p></td>
</tr>
<tr>
<td style="border: 1px solid #a2a9b1"><p><strong>Predefine:</strong></p></td>
<td style="border: 1px solid #a2a9b1"><p>A Define with built in value. Includes four underscores in its name: ${__&lt;<em>UPCASE</em>&gt;__}, eg, ${}</p></td>
</tr>
<tr>
<td style="border: 1px solid #a2a9b1"><p><strong>Register:</strong></p></td>
<td style="border: 1px solid #a2a9b1"><p>A pre-declared variable, one of $0 - $9, $R0 - $R9</p></td>
</tr>
<tr>
<td style="border: 1px solid #a2a9b1"><p><strong>Script:</strong></p></td>
<td style="border: 1px solid #a2a9b1"><p>A (.nsi) text file that sets some attributes (minimally, <code>outfile</code>), usually declares/defines/assigns some Symbols, then lists the Pages, in order, to walk the (un)installing user through. Zero or more Functions and at least one Section follow. Plug-ins may be called and header (.nsh) scripts <code>!include</code>d</p></td>
</tr>
<tr>
<td style="border: 1px solid #a2a9b1"><p><strong>Section:</strong></p></td>
<td style="border: 1px solid #a2a9b1"><p>A block of commands "executed in order by the resulting installer." "If [Attribute] ComponentText is set, the user will have the option of disabling/enabling each visible section. If a section's name is 'Uninstall' or is prefixed with 'un.', it's an uninstaller section."</p></td>
</tr>
<tr>
<td style="border: 1px solid #a2a9b1"><p><strong>Symbol:</strong></p></td>
<td style="border: 1px solid #a2a9b1"><p>Define (Predefine or user <code>!define</code>) or Variable</p></td>
</tr>
<tr>
<td style="border: 1px solid #a2a9b1"><p><strong>Variable:</strong></p></td>
<td style="border: 1px solid #a2a9b1"><p>A globally-scoped constant, register, or user variable</p></td>
</tr>
</tbody>
</table>

---

Source: [NSIS Wiki](https://nsis.sourceforge.io/Glossary) | [Wayback Machine](https://web.archive.org/web/2026/https://nsis.sourceforge.io/Glossary)
