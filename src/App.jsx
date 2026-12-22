import "./App.css";

function App() {
    return (
        <>
            <header className="header">
                <h1 className="m_0">Calculadora</h1>
            </header>

            {/* <!-- texto --> */}
            <section className="sectionContainer m_0">
                <p>
                    Realiza tus cálculos de manera rápida y sencilla, para
                    usarla, simplemente presiona los botones que correspondan a
                    la operación que necesites.
                </p>
                <p>
                    Importante las expresiones entre paréntesis deben estar
                    seguidas por un operador matemático. Por ejemplo:
                </p>
                <p className="pExplication">
                    En lugar de: <strong>(4+2) 3</strong> Debe escribirse:
                    <strong>(4+2) x 3</strong>
                </p>
                <p>El botón ← permite borrar el último dato ingresado.</p>

                {/* <!-- Calculadora --> */}
                <div id="entradas" className="containerCalculadora">
                    <form name="calculadora" className="formularioCalculadora">
                        {/* <!-- Resultado --> */}
                        <input
                            type="textfield"
                            name="ans"
                            value=""
                            autocomplete="off"
                            readonly
                        />
                        <br />

                        {/* <!-- Botones --> */}
                        <input type="reset" value="C" />
                        <input
                            type="button"
                            value="←"
                            onclick="
                            document.calculadora.ans.value =
                                document.calculadora.ans.value.slice(0, -1)
                        "
                        />
                        <input
                            type="button"
                            value="("
                            onclick="document.calculadora.ans.value += '('"
                        />
                        <input
                            type="button"
                            value=")"
                            onclick="document.calculadora.ans.value += ')'"
                        />
                        <br />
                        <input
                            type="button"
                            value="7"
                            onclick="document.calculadora.ans.value += '7'"
                        />
                        <input
                            type="button"
                            value="8"
                            onclick="document.calculadora.ans.value += '8'"
                        />
                        <input
                            type="button"
                            value="9"
                            onclick="document.calculadora.ans.value += '9'"
                        />
                        <input
                            type="button"
                            value="+"
                            onclick="document.calculadora.ans.value += '+'"
                        />
                        <br />
                        <input
                            type="button"
                            value="4"
                            onclick="document.calculadora.ans.value += '4'"
                        />
                        <input
                            type="button"
                            value="5"
                            onclick="document.calculadora.ans.value += '5'"
                        />
                        <input
                            type="button"
                            value="6"
                            onclick="document.calculadora.ans.value += '6'"
                        />
                        <input
                            type="button"
                            value="-"
                            onclick="document.calculadora.ans.value += '-'"
                        />
                        <br />
                        <input
                            type="button"
                            value="1"
                            onclick="document.calculadora.ans.value += '1'"
                        />
                        <input
                            type="button"
                            value="2"
                            onclick="document.calculadora.ans.value += '2'"
                        />
                        <input
                            type="button"
                            value="3"
                            onclick="document.calculadora.ans.value += '3'"
                        />
                        <input
                            type="button"
                            value="x"
                            onclick="document.calculadora.ans.value += '*'"
                        />
                        <br />
                        <input
                            type="button"
                            value="0"
                            onclick="document.calculadora.ans.value += '0'"
                        />
                        <input
                            type="button"
                            value="."
                            onclick="document.calculadora.ans.value += '.'"
                        />
                        <input
                            type="button"
                            value="="
                            onclick="
                            document.calculadora.ans.value = eval(
                                document.calculadora.ans.value,
                            )
                        "
                        />
                        <input
                            type="button"
                            value="/"
                            onclick="document.calculadora.ans.value += '/'"
                        />
                    </form>
                </div>
            </section>
        </>
    );
}

export default App;
