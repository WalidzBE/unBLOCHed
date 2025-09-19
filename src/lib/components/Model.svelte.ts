/**
 * @fileoverview Core quantum mechanics model for the unBLOCHed Bloch sphere simulator.
 * This module provides the fundamental data structures and operations for quantum states,
 * density matrices, gate matrices, and their interactions with the Bloch sphere representation.
 * 
 * The main classes include:
 * - FancyMatrix: Base class for bidirectional LaTeX/mathematical matrix representation
 * - DensityMatrix: Quantum state representation with Bloch sphere coordinates
 * - GateMatrix: Quantum gate operations that can be applied to quantum states
 * - Various utility functions for quantum mechanical calculations
 */

import { ComputeEngine } from '@cortex-js/compute-engine';
import {
    type Complex, 
    create,
    all,
    mod,
    multiply,
} from 'mathjs'

const config = {
    absTol: 1e-10,
}
const math = create(all, config)

/**
 * Represents a 2x2 complex matrix used throughout the quantum simulator.
 * This is the fundamental data structure for quantum states and operations.
 * @typedef {[[Complex, Complex], [Complex, Complex]]} ComplexMat2x2
 */
export type ComplexMat2x2 = [[Complex, Complex], [Complex, Complex]];


/**
 * Represents the validation result of a matrix operation.
 * Used throughout the system to provide feedback on matrix validity.
 * @class MatrixValidity
 */
class MatrixValidity {
    /** Whether the matrix is valid */
    isValid: boolean;
    /** Human-readable message describing validation result or error */
    message: string;

    /**
     * Creates a new MatrixValidity instance
     * @param {boolean} valid - Whether the matrix is valid
     * @param {string} message - Optional validation message
     */
    constructor(valid: boolean, message: string=''){
        this.isValid = valid;
        this.message = message
    }
}
/**
 * Utility function to print a 2x2 complex matrix to the console.
 * Useful for debugging and development.
 * @param {ComplexMat2x2} mat - The complex matrix to print
 */
export function print_mat(mat: ComplexMat2x2) {
    console.log(`[${mat[0][0]}, ${mat[0][1]},\n${mat[1][0]}, ${mat[1][1]}]`)
}

/**
 * Computes the Hermitian conjugate (dagger) of a complex matrix.
 * This operation is fundamental in quantum mechanics for unitary operations.
 * @param {ComplexMat2x2|math.Matrix} mat - The matrix to compute the dagger of
 * @returns {math.Matrix} The Hermitian conjugate of the input matrix
 */
function dagger(mat:ComplexMat2x2|math.Matrix) {
    return math.conj(math.transpose(mat))
}

/**
 * Creates a new 2x2 complex matrix from a flat array of 4 entries.
 * The entries are arranged in row-major order: [m00, m01, m10, m11]
 * @param {(string|Complex|number)[]} entries - An array of exactly 4 values that can be converted to complex numbers
 * @returns {ComplexMat2x2|null} A 2x2 complex matrix or null if the input is invalid
 * @example
 * // Create identity matrix
 * const identity = newComplexMat2x2([1, 0, 0, 1]);
 * // Create Pauli-X matrix
 * const pauliX = newComplexMat2x2([0, 1, 1, 0]);
 */
function newComplexMat2x2(entries: (string|Complex|number)[]): ComplexMat2x2|null {
    if (!Array.isArray(entries) || entries.length !== 4) {
        return null;
    }
    let mat: ComplexMat2x2 = [
        [math.complex(entries[0]), math.complex(entries[1])],
        [math.complex(entries[2]), math.complex(entries[3])]
    ];
    return mat;
}

/**
 * Represents a parameter used in matrix expressions with LaTeX representation.
 * Parameters allow matrices to be parameterized with user-editable values like angles or coefficients.
 * @class MatrixParam
 * @example
 * // Create a parameter for rotation angle
 * const thetaParam = new MatrixParam('theta', '\\pi/4', '\\theta', true);
 */
export class MatrixParam {
    /** Internal name used for computation */
    name: string;
    /** LaTeX expression for the parameter value */
    latexValue: string;
    /** LaTeX label for display purposes */
    latexLabel: string;
    /** Whether this parameter can be edited by the user */
    userEditable: boolean;

    /**
     * Creates a new matrix parameter
     * @param {string} name - Internal name for the parameter
     * @param {string} latexValue - LaTeX expression representing the parameter value
     * @param {string} latexLabel - LaTeX label for display
     * @param {boolean} userEditable - Whether the user can edit this parameter
     */
    constructor(name: string, latexValue: string, latexLabel: string, userEditable: boolean) {
        this.name = name;
        this.latexValue = latexValue; 
        this.latexLabel = latexLabel;
        this.userEditable = userEditable;
    }

    /**
     * Creates a deep copy of this parameter
     * @returns {MatrixParam} A new MatrixParam instance with the same values
     */
    clone() : MatrixParam {
        return new MatrixParam(this.name, this.latexValue, this.latexLabel, this.userEditable)
    }
}

/**
 * Base class that manages both mathematical and LaTeX aspects of a 2x2 matrix.
 * Provides bidirectional synchronization between LaTeX input and mathematical computations.
 * This class is designed to work seamlessly with DynamicMatrix.svelte for interactive matrix editing.
 * 
 * @class FancyMatrix
 * @example
 * // Create a parameterized rotation matrix
 * const rotMatrix = new FancyMatrix(
 *   [['\\cos(\\theta)', '-\\sin(\\theta)'], ['\\sin(\\theta)', '\\cos(\\theta)']],
 *   '1',
 *   'R',
 *   [new MatrixParam('theta', '\\pi/4', '\\theta', true)]
 * );
 */
export class FancyMatrix {
    /** LaTeX multiplier placed in front of the matrix */
    protected _latexMult: string;
    /** The mathematical matrix used for calculations */
    protected _mat: ComplexMat2x2;
    /** The LaTeX representation of matrix elements for display */
    protected _latexMat: (string)[][];
    /** Array of parameters that can be used in matrix expressions */
    protected _parameter_array: MatrixParam[];
    /** Base label for the matrix */
    protected _label: string;
    /** Label including parameter information */
    protected _labelWParams: string;
    /** Whether the matrix is consistent with its display representation */
    isConsistent: boolean;
    /** User-facing message about matrix status or errors */
    userMessage: string|null;
    /** ComputeEngine instance for LaTeX expression evaluation */
    ce: ComputeEngine;

    /**
     * Creates a new FancyMatrix instance
     * @param {string[][]} latexMat - 2x2 array of LaTeX expressions for matrix elements
     * @param {string} latexMult - LaTeX expression for the matrix multiplier
     * @param {string} label - Display label for the matrix
     * @param {MatrixParam[]} parameters - Array of parameters used in the matrix expressions
     * @param {ComplexMat2x2} mat - Optional pre-computed matrix values (used for cloning)
     */
    constructor(latexMat: string[][], latexMult: string, label: string, parameters: MatrixParam[] = [], mat?: ComplexMat2x2){
        this.ce = new ComputeEngine();
        this._label = label;
        this.isConsistent = $state(true);
        this.userMessage = $state(null); 
        this._parameter_array = parameters;
        for (let p of this._parameter_array) {
            this.ce.box(p.name).value = p.latexValue;
        }
        // We need to tell the ComputeEngine how to
        // deal with placeholders (not really necessary for now
        // since we strip them away in DynamicMatrix.svelte)
        this.ce.latexDictionary = [
            ...this.ce.latexDictionary,
            {
                latexTrigger: '\\placeholder',
                // @ts-ignore
                parse: (parser) => {
                parser.parseOptionalGroup();
                return parser.parseGroup() ?? ['Error', "'missing'"];
                },
            },
        ];
        let generatedMatrix = this.generateMatrixFromLatex(latexMat, latexMult);
        let res = this.validateMatrix(generatedMatrix);
        if (!res.isValid && !mat) {
            latexMult = this.fallbackLatexMult();
            latexMat = this.fallbackLatexMat();
            generatedMatrix = this.generateMatrixFromLatex(latexMat, latexMult);
            console.error(`${this.label}: The provided parameters would result in an invalid matrix: ${res.message}`);
        }
        // If a mat (ComplexMat2x2) was passed as a parameter we trust the caller and use it as this._mat
        // This feature is used by the clone function to create an instance of the class with exactly the same values
        // It prevents the check on latexMat in cases where we truncated the values and this would result in an invalid matrix
        this._mat= $state(mat ? mat.map(row => row.map(x => math.complex(x))) as ComplexMat2x2 : generatedMatrix);

        this._latexMult = latexMult; 
        // I use map because I want to "loose" the reference from the original passed value
        // to prevent scenarios where who initiates an instance of the class passing a matrix
        // is able to edit this._latexMat by changing the value of the original matrix
        this._latexMat = $state(latexMat.map(row => row.map(x => x)));

        this._labelWParams = this.label;
        let editableParams = this.parameterArray.filter(x => x.userEditable)
        if (this.parameterArray.length > 0 && editableParams.length > 0){
            this._labelWParams += '(';
            for (let i = 0; i < editableParams.length; i++) {
                this._labelWParams += editableParams[i].latexLabel;
                if (i !== editableParams.length - 1) {
                    this._labelWParams += ", ";
                }
            }
            this._labelWParams += ')';
        }
        
    }
    /**
     * Provides fallback LaTeX matrix in case of initialization errors
     * @returns {string[][]} A 2x2 zero matrix in LaTeX format
     * @protected
     */
    protected fallbackLatexMat(): string[][]{
        return [['0', '0'], ['0', '0']];
    }
    
    /**
     * Provides fallback LaTeX multiplier in case of initialization errors
     * @returns {string} A LaTeX expression representing 1
     * @protected
     */
    protected fallbackLatexMult(): string {
        return  '1';
    }

    /**
     * Updates the matrix with new values if the matrix is valid
     * @param {ComplexMat2x2} newMat - The new matrix values to set
     * @returns {MatrixValidity} Validation result indicating success or failure
     */
    setMatrixValue(newMat:ComplexMat2x2) : MatrixValidity {
        let res = this.validateMatrix(newMat);
        
        if (res.isValid) {
            // If the value of a matrix element I have to invalidate the
            // multiplier and apply it to each element
            this._latexMult = '1';
            for (let i = 0; i < 2; i++){
                for (let j = 0; j < 2; j++){
                    let newElement = newMat[i][j];
                    // Do not update if value is unchanged
                    if (math.equal(newElement, this._mat[i][j])){
                        continue
                    }
                    this._mat[i][j] = newElement
                    this._latexMat[i][j] = math.round(newElement, 2).toString();
                }
            } 
        }
        return res;
    }

    /**
     * Updates a single matrix element and reflects the change in LaTeX representation
     * @param {Complex} value - The new complex value for the element
     * @param {number} i - Row index (0 or 1)
     * @param {number} j - Column index (0 or 1)
     * @returns {MatrixValidity} Validation result indicating success or failure
     */
    setValue(value: Complex, i: number, j:number) : MatrixValidity {
        let newMat = this._mat.map(row => row.map(el => math.clone(el))) as ComplexMat2x2;
        
        newMat[i][j] = value;
        return this.setMatrixValue(newMat);
    }


    /**
     * Updates the matrix from LaTeX expressions
     * @param {string[][]} newLatexMat - 2x2 array of LaTeX expressions
     * @param {string} mult - LaTeX expression for the multiplier
     * @returns {MatrixValidity} Validation result indicating success or failure
     */
    setMatrixFromLatex(newLatexMat: (string)[][], mult: string) : MatrixValidity {
        // If a multiplier is present in the matrix, use it to calculate
        // the real value of the matrix element
        // The element of the latex matrix ignores the presence of the multiplier
        // let complete_expr = `(${mult}) * (${latex})`; 
        // console.info(complete_expr);
        
        // First we have to compute the resulting "math" matrix to check if it would be
        // valid
        let newMat = this.generateMatrixFromLatex(newLatexMat, mult);
        let res = this.validateMatrix(newMat);
        if (res.isValid){
            for (let i = 0; i < 2; i++){
                for (let j = 0; j < 2; j++){
                    this._mat[i][j] = newMat[i][j]
                    this._latexMat[i][j] = newLatexMat[i][j];
                }
            }
            this._latexMult = mult;
            this.isConsistent = true;
        }
        return res;
    }

    /**
     * Generates a mathematical matrix from LaTeX expressions and multiplier
     * @param {string[][]} newLatexMat - 2x2 array of LaTeX expressions for matrix elements
     * @param {string} mult - LaTeX expression for the multiplier
     * @returns {ComplexMat2x2} The computed complex matrix
     */
    generateMatrixFromLatex(newLatexMat: (string)[][], mult: string) : ComplexMat2x2 {

        let newMat = newLatexMat.map((row)=>row.map((el) => {

            for (let p of this._parameter_array) {
                this.ce.box(p.name).value = this.ce.parse(p.latexValue).N();
                
            }
            let converted = this.ce.parse(el).N();
            // console.log(converted);
            
            
            return math.complex(converted.re, converted.im);
        }
        )) as ComplexMat2x2;

        let eval_mult = this.ce.parse(mult).N();
        let computedMult = math.complex(eval_mult.re, eval_mult.im);
        for (let i = 0; i < 2; i++){
            for (let j = 0; j < 2; j++){
                newMat[i][j]= math.multiply(newMat[i][j], computedMult) as Complex;
            }
        }   
        return newMat;
    }

    /**
     * Validates a complex matrix to ensure all elements are valid
     * @param {ComplexMat2x2} newMat - The matrix to validate
     * @returns {MatrixValidity} Validation result with error message if invalid
     */
    validateMatrix(newMat: ComplexMat2x2) : MatrixValidity {
        for (let i = 0; i < 2; i++){
            for (let j = 0; j < 2; j++){
                let el = newMat[i][j]
                
                if (
                    math.typeOf(el) != 'Complex' ||
                    el.valueOf() == 'Infinity'
                    ){
                    
                    return new MatrixValidity(false, `Invalid input`);
                }
            } 
        }
        return new MatrixValidity(true, '');
    }

    /**
     * Updates a parameter's LaTeX value and regenerates the matrix
     * @param {string} paramName - Name of the parameter to update
     * @param {string} latexValue - New LaTeX value for the parameter
     * @returns {MatrixValidity} Validation result after updating the parameter
     */
    setParameterLatex(paramName: string, latexValue: string){
        let targetParam = this._parameter_array.find(p => p.name == paramName);
        if (targetParam) {
            targetParam.latexValue = latexValue;
        }
        else {
            console.error(`Wrong matrix parameter name ${paramName}`)
        }
        let res = this.setMatrixFromLatex(this._latexMat, this._latexMult);
        return res;
    }

    /**
     * Gets the mathematical matrix representation
     * @returns {ComplexMat2x2} The current complex matrix
     */
    get mat(){
        return this._mat;
    }
    
    /**
     * Gets the LaTeX matrix representation
     * @returns {string[][]} The LaTeX expressions for matrix elements
     */
    get latexMat(){
        return this._latexMat;
    }
    
    /**
     * Gets the LaTeX multiplier
     * @returns {string} The LaTeX expression for the multiplier
     */
    get latexMult(){
        return this._latexMult;
    }
    
    /**
     * Gets the array of parameters used in this matrix
     * @returns {MatrixParam[]} Array of matrix parameters
     */
    get parameterArray() {
        return this._parameter_array;
    }

    /**
     * Gets the matrix label
     * @returns {string} The matrix label
     */
    get label(): string {
        return this._label;
    }
    
    /**
     * Sets the matrix label
     * @param {string} val - New label for the matrix
     */
    set label(val: string) {
        this._label = val
    }
    
    /**
     * Gets the matrix label with parameters
     * @returns {string} The label including parameter information
     */
    get labelWParams(): string {
        return this._labelWParams;
    }
    /**
     * Computes the transpose of the matrix
     * @returns {ComplexMat2x2} The transposed matrix
     * @protected
     */
    protected T() : ComplexMat2x2{
        return math.transpose(this._mat)
    }

    /**
     * Creates a deep copy of this matrix
     * @returns {this} A new instance of the same class with identical values
     */
    clone(): this {
        let cl = new (this.constructor as new (latexMat: string[][], latexMult: string, label: string, parameters: MatrixParam[], mat? :ComplexMat2x2) => this)(this._latexMat, this._latexMult, this.label, this._parameter_array, this._mat);
        cl.isConsistent = this.isConsistent;
        cl.userMessage = this.userMessage;
        return cl;
        // const copy = Object.create(Object.getPrototypeOf(this));
        // Object.assign(copy, this);
    }
    
    /**
     * Copies values from another FancyMatrix instance into this one
     * @param {this} FM - The matrix to copy values from
     */
    copy(FM: this) {
        this._label = FM._label;
        this._latexMat = FM.latexMat;
        this._latexMult = FM.latexMult;
        this._mat = FM.mat;
        this._parameter_array = FM.parameterArray;
        this.isConsistent = FM.isConsistent;
        this.userMessage = FM.userMessage;
    }

}

/**
 * Represents a quantum density matrix with Bloch sphere representation.
 * Extends FancyMatrix to provide quantum-specific functionality including
 * conversion to Bloch sphere coordinates and quantum state operations.
 * 
 * A density matrix ρ represents a quantum state and must satisfy:
 * - ρ† = ρ (Hermitian)
 * - Tr(ρ) = 1 (unit trace)
 * - ρ ≥ 0 (positive semidefinite)
 * 
 * @class DensityMatrix
 * @extends FancyMatrix
 * @example
 * // Create a |0⟩ state
 * const groundState = new DensityMatrix([['1', '0'], ['0', '0']], '1', 'ρ');
 * // Create a |+⟩ state (superposition)
 * const plusState = new DensityMatrix([['1/2', '1/2'], ['1/2', '1/2']], '1', 'ρ');
 */
export class DensityMatrix extends FancyMatrix {
    /** Matrix element (0,0) - amplitude for |0⟩⟨0| */
    #a: Complex;
    /** Matrix element (1,0) - amplitude for |1⟩⟨0| */
    #b: Complex;
    /** Matrix element (0,1) - amplitude for |0⟩⟨1| */
    #c: Complex;
    /** Matrix element (1,1) - amplitude for |1⟩⟨1| */
    #d: Complex;
    // Note that the values of y and z are swapped to account
    // for the fact that threejs uses a different notation
    // This **should** allow us to forget about the different
    // notation in the rest of the code

    /**
     * Creates a new DensityMatrix instance
     * @param {string[][]} latexMat - 2x2 array of LaTeX expressions for matrix elements
     * @param {string} latexMult - LaTeX expression for the matrix multiplier
     * @param {string} label - Display label for the matrix
     * @param {MatrixParam[]} params - Array of parameters used in the matrix expressions
     * @param {ComplexMat2x2} mat - Optional pre-computed matrix values
     */
    constructor(latexMat: string[][], latexMult: string, label: string, params: MatrixParam[] = [], mat?: ComplexMat2x2) {
        super(latexMat, latexMult, label, params, mat);
        this.#a = $derived(this._mat[0][0]);
        this.#b = $derived(this._mat[1][0]);
        this.#c = $derived(this._mat[0][1]);
        this.#d = $derived(this._mat[1][1]);

        
    //     this.#blochV= $derived([
    //     2*this.#b.re,
    //     2*this.#a.re - 1,
    //     2*this.#b.im
    // ])
    }
        
    /**
     * Provides fallback LaTeX matrix for DensityMatrix (ground state |0⟩⟨0|)
     * @returns {string[][]} A 2x2 matrix representing the |0⟩ ground state
     * @protected
     */
    protected fallbackLatexMat(): string[][]{
        return [['1', '0'], ['0', '0']];
    }
    /**
     * Computes the Bloch vector representation of this density matrix.
     * The Bloch vector (x,y,z) represents the quantum state on the Bloch sphere.
     * For a pure state |ψ⟩ = α|0⟩ + β|1⟩, the Bloch vector components are:
     * - x = 2*Re(α*β*)
     * - y = 2*Im(α*β*) 
     * - z = |α|² - |β|²
     * @returns {[number, number, number]} The Bloch vector [x, y, z] coordinates
     * @see {@link https://faculty.csbsju.edu/frioux/q-intro/BlochVectorEntropy.pdf}
     */
    get blochV(): [number, number, number]{
        // return this.#blochV  as [number, number, number];
        let pauliX = newComplexMat2x2([0, 1, 1, 0]);
        let pauliY = newComplexMat2x2([0, '-i', 'i', 0]);
        let pauliZ = newComplexMat2x2([1, 0, 0, -1]);
        // Note that the values of y and z are swapped to account
        // for the fact that threejs uses a different notation
        // This **should** allow us to forget about the different
        // notation in the rest of the code
        let paulis: ComplexMat2x2[] = [pauliX!, pauliZ!, pauliY!];
        let blochV = [];
        for (let p of paulis) {
            blochV.push(math.trace(math.multiply(this._mat, p)));
        }
        return blochV as [number, number, number];
    }

    /**
     * Computes the azimuthal angle φ of the Bloch vector
     * @returns {number} The phi angle in radians [0, 2π)
     */
    get phi(){
        const phi = math.atan2(this.#b.im, this.#b.re);
        return (phi + 2 * Math.PI) % (2 * Math.PI);
    }

    /**
     * Determines if this density matrix represents a pure quantum state.
     * A state is pure if Tr(ρ²) = 1, otherwise it's a mixed state.
     * @param {ComplexMat2x2|null} matrix - Optional matrix to test (defaults to this matrix)
     * @returns {boolean} True if the state is pure, false if mixed
     * @see Nielsen & Chuang, "Quantum Computation and Quantum Information", page 100
     */
    isPureState(matrix: ComplexMat2x2 | null = null): boolean {

        let mat = math.matrix(matrix ?? this._mat);
        let TrRhoSquared = math.trace(math.multiply(mat, mat)) as unknown as Complex;
        if (math.smaller(TrRhoSquared.re, 1)){
            return false;
        }
        return true;
        
    }

    /**
     * Validates that a matrix represents a valid quantum density matrix.
     * A valid density matrix must satisfy:
     * 1. Hermitian: ρ† = ρ
     * 2. Positive semidefinite: all eigenvalues ≥ 0
     * 3. Unit trace: Tr(ρ) = 1
     * @param {ComplexMat2x2} newMat - The matrix to validate
     * @returns {MatrixValidity} Validation result with detailed error messages
     * @see Nielsen & Chuang, Theorem 2.5
     * @see {@link https://mathworld.wolfram.com/PositiveDefiniteMatrix.html}
     */
    validateMatrix(newMat: ComplexMat2x2) : MatrixValidity {
        let preliminary_validation = super.validateMatrix(newMat); 
        if (preliminary_validation.isValid){
            // Convert the matrix to mathjs object to
            // make operations easier
            let mat = math.matrix(newMat);


            // Hermitian
            if (!math.deepEqual(mat, dagger(mat))) {
                return new MatrixValidity(false, 'Not Hermitian')
            }

            // (2) Positive semidefinite
            let ei = math.eigs(mat).values.valueOf() as Complex[];
            
            for (let v of ei) {
                v = math.complex(v);
                
                if (math.isZero(v.im)) { // not complex
                    if (math.smallerEq(v.re, 1)  && math.largerEq(v.re, 0)){ //between 0 and 1
                        continue
                    }
                }

                return new MatrixValidity(false, 'Not a positive operator')
                
            }

            // (1) Unitary trace
            let Tr = math.trace(mat) as unknown as Complex ;
            
            if (!math.isZero(Tr.im)) {
                console.log(Tr);
                console.log(math.typeOf(Tr));
                
                
                console.error(`The matrix has imaginary trace ${Tr}, this should be caught by the other checks`)
                return new MatrixValidity(false, 'Negative eigenvalues, please report this to the developer')
            }

            if (math.compare(Tr.re, 1) == 1){
                return new MatrixValidity(false, `$\\operatorname{tr}[\\rho] \\neq 1$`)
            }


            return new MatrixValidity(true);
        }
        return preliminary_validation
    }

    /**
     * Gets the (0,0) element of the density matrix
     * @returns {Complex} The upper-left matrix element
     */
    get a(){
        return this.#a;
    }
    
    /**
     * Gets the (1,0) element of the density matrix
     * @returns {Complex} The lower-left matrix element
     */
    get b(){
        return this.#b;
    }
    
    /**
     * Gets the (0,1) element of the density matrix
     * @returns {Complex} The upper-right matrix element
     */
    get c(){
        return this.#c;
    }
    
    /**
     * Gets the (1,1) element of the density matrix
     * @returns {Complex} The lower-right matrix element
     */
    get d(){
        return this.#d;
    }

    /**
     * Applies a quantum gate to this density matrix.
     * Performs the transformation: ρ' = UρU† where U is the gate matrix.
     * This is the standard evolution of a quantum state under unitary operations.
     * @param {GateMatrix} GM - The quantum gate to apply
     */
    apply_gate(GM: GateMatrix) {
        let gate_mat = GM.mat
        let gate_dag = dagger(gate_mat)
        let newMat = math.multiply(gate_mat, math.multiply(this._mat, gate_dag)) as ComplexMat2x2;
        let res = this.setMatrixValue(newMat);
    }

    /**
     * Computes the length of the Bloch vector.
     * For pure states, this equals 1. For mixed states, it's less than 1.
     * @returns {number} The magnitude of the Bloch vector
     */
    L(){
        return math.sqrt(this.blochV[0]^2 + this.blochV[1]^2 + this.blochV[2]^2)
    }
}

/**
 * A parameterized density matrix that allows direct manipulation of Bloch sphere coordinates.
 * This class provides an interface for controlling quantum states via spherical coordinates
 * (phi, theta, length) rather than matrix elements, making it ideal for interactive visualization.
 * 
 * The state is automatically computed from the spherical parameters:
 * - phi: azimuthal angle (0 to 2π)
 * - theta: polar angle (0 to 2π) 
 * - length: Bloch vector magnitude (0 to 1, where 1 = pure state, <1 = mixed state)
 * 
 * @class FakeDensityMatrix
 * @extends DensityMatrix
 * @example
 * // Create a state on the +X axis of the Bloch sphere
 * const xState = new FakeDensityMatrix(0, π/2, 1);
 * // Create a mixed state at the north pole
 * const mixedZ = new FakeDensityMatrix(0, 0, 0.5);
 */
export class FakeDensityMatrix extends DensityMatrix {
    /** Azimuthal angle φ in radians */
    private _phi: number;
    /** Polar angle θ in radians */
    private _theta: number;
    /** Bloch vector magnitude (0 to 1) */
    private _length: number;
    
    /**
     * Creates a new FakeDensityMatrix with specified Bloch sphere coordinates
     * @param {number} phi - Azimuthal angle in radians (default: 0)
     * @param {number} theta - Polar angle in radians (default: 0)
     * @param {number} length - Bloch vector magnitude from 0 to 1 (default: 1)
     */
    constructor(phi: number =0 , theta: number = 0 , length: number = 1) {
        let params = [
            new MatrixParam(`theta`, `0`, `\\theta`, false),
            new MatrixParam(`phi`, `0`, `\\phi`, false),
        ];
        let latexMult = '1';
        let label = '\\rho';
        let latexMat = [
            ['\\cos^2(\\frac{\\theta}{2})', '\\frac{1}{2} \\sin(\\theta) e^{-i \\phi}'],
            ['\\frac{1}{2} \\sin(\\theta) e^{i \\phi}', '\\sin^2(\\frac{\\theta}{2})']
        ]
        super(latexMat, latexMult, label, params);
        this._phi = $state(phi);
        this._theta = $state(theta);
        this._length = $state(length);
    }
    
    /**
     * Gets the azimuthal angle φ
     * @returns {number} The phi angle in radians [0, 2π)
     */
    get phi() {
        return this._phi;
    }

    /**
     * Sets the azimuthal angle φ and updates the matrix
     * @param {number} p - New phi angle in radians (automatically wrapped to [0, 2π))
     */
    set phi(p: number) {
        this._phi = math.mod(p, math.multiply(2, math.pi));
        this.setParameterLatex('phi', `${this._phi}`);
    }

    /**
     * Gets the polar angle θ
     * @returns {number} The theta angle in radians [0, 2π)
     */
    get theta() {
        return this._theta;
    }

    /**
     * Sets the polar angle θ and updates the matrix
     * @param {number} t - New theta angle in radians (automatically wrapped to [0, 2π))
     */
    set theta(t: number) {
        this._theta = math.mod(t, math.multiply(2, math.pi));
        this.setParameterLatex('theta', `${this._theta}`);
    }
    
    /**
     * Gets the Bloch vector magnitude
     * @returns {number} The length value [0, 1]
     */
    get length() {
        return this._length;
    }
    
    /**
     * Sets the Bloch vector magnitude
     * @param {number} v - New length value (automatically clamped to [0, 1])
     */
    set length(v : number) {
        this._length = math.min(math.max(v, 0), 1);
    }
    

        
    /**
     * Computes the Bloch vector from spherical coordinates.
     * Overrides the parent class method to use the direct spherical parameterization.
     * @returns {[number, number, number]} The Bloch vector [x, y, z] coordinates
     * @override
     */
    get blochV() : [number, number, number] {
        const x = this.length * Math.sin(this.theta) * Math.cos(this.phi);
        const y = this.length * Math.sin(this.theta) * Math.sin(this.phi);
        const z = this.length * Math.cos(this.theta);
        return [x, z, y];
    }

}

/**
 * Represents a quantum gate matrix that can be applied to quantum states.
 * Extends FancyMatrix to provide quantum gate-specific functionality including
 * unitarity validation and rotation analysis for Bloch sphere visualization.
 * 
 * A valid quantum gate must be unitary: U†U = UU† = I
 * This ensures that quantum operations preserve probability and are reversible.
 * 
 * @class GateMatrix
 * @extends FancyMatrix
 * @example
 * // Create a Pauli-X gate (bit flip)
 * const pauliX = new GateMatrix([['0', '1'], ['1', '0']], '1', 'X');
 * // Create a Hadamard gate
 * const hadamard = new GateMatrix([['1', '1'], ['1', '-1']], '1/\\sqrt{2}', 'H');
 * // Create a parameterized rotation gate
 * const rotZ = new GateMatrix([['e^{-i\\theta/2}', '0'], ['0', 'e^{i\\theta/2}']], '1', 'R_z', 
 *   [new MatrixParam('theta', '\\pi/4', '\\theta', true)]);
 */
export class GateMatrix extends FancyMatrix {
    /**
     * Creates a new GateMatrix instance
     * @param {string[][]} latexMat - 2x2 array of LaTeX expressions for matrix elements
     * @param {string} latexMult - LaTeX expression for the matrix multiplier
     * @param {string} label - Display label for the gate
     * @param {MatrixParam[]} params - Array of parameters used in the gate expressions
     * @param {ComplexMat2x2} mat - Optional pre-computed matrix values
     */
    constructor(latexMat: string[][], latexMult: string, label: string, params: MatrixParam[] = [], mat?: ComplexMat2x2) {
        super(latexMat, latexMult, label, params, mat);
    }
    /**
     * Provides fallback LaTeX matrix for GateMatrix (identity gate)
     * @returns {string[][]} A 2x2 identity matrix in LaTeX format
     * @protected
     */
    protected fallbackLatexMat(): string[][]{
        return [['1', '0'], ['0', '1']];
    }

    /**
     * Validates that a matrix represents a valid quantum gate.
     * A valid quantum gate must be unitary: U†U = I
     * "Amazingly, this unitarity constraint is the only constraint on quantum gates.
     * Any unitary matrix specifies a valid quantum gate!" - Nielsen & Chuang
     * @param {ComplexMat2x2} newMat - The matrix to validate
     * @returns {MatrixValidity} Validation result with detailed error messages
     * @see Nielsen & Chuang, "Quantum Computation and Quantum Information", page 18
     */
    validateMatrix(newMat: ComplexMat2x2) : MatrixValidity {
        let preliminary_validation = super.validateMatrix(newMat); 
        if (!preliminary_validation.isValid){
            return preliminary_validation;
        }
        // Check if the matrix is unitary
        let mTm = math.multiply(newMat, dagger(newMat));
        if (!math.deepEqual(mTm, math.identity(2))) {
            return new MatrixValidity(false, "Not unitary")
        }
        return new MatrixValidity(true);
    }

    /**
     * Computes the rotation angle of this quantum gate on the Bloch sphere.
     * Any single-qubit unitary can be represented as a rotation by angle θ around some axis.
     * @returns {number} The rotation angle in radians
     */
    get rotationAngle() : number {
        let O = math.matrix(this._mat);
        let e_ia = math.complex(math.sqrt(math.det(O)));
        e_ia.im *= -1;

        let argAcos = math.multiply(e_ia, math.divide(math.trace(O), 2)) as Complex;
        let theta = math.multiply(math.acos(argAcos), 2) as number;
        
        return theta;
    }
    
    /**
     * Computes the rotation axis of this quantum gate on the Bloch sphere.
     * Returns the normalized axis vector around which the gate performs rotation.
     * @returns {[number, number, number]|null} The rotation axis [x, y, z] or null if no rotation
     * @see {@link https://quantumcomputing.stackexchange.com/a/16538}
     */
    get rotationAxis() : [number, number, number]|null {
        let pauliX = newComplexMat2x2([0, 1, 1, 0]);
        let pauliY = newComplexMat2x2([0, '-i', 'i', 0]);
        let pauliZ = newComplexMat2x2([1, 0, 0, -1]);
        // Note that the values of y and z are swapped to account
        // for the fact that threejs uses a different notation
        // This **should** allow us to forget about the different
        // notation in the rest of the code
        let paulis: ComplexMat2x2[] = [pauliX!, pauliZ!, pauliY!];

        let O = math.matrix(this._mat);
        let e_ia = math.complex(math.sqrt(math.det(O)));
        e_ia.im *= -1;

        let theta = this.rotationAngle;
        
        if(math.isZero(theta)){
          return null;
        }

        let rotVect: number[] = [];
        for (let p of paulis) {
            let num = math.multiply(e_ia, math.trace(math.multiply(O, p))) as Complex;
            let den = math.multiply(math.complex('2i'), math.sin(theta/2)) as Complex;
            // den2 is an attempt at simplify the denominator by substituting the value of theta (done by wolfram:
            // https://www.wolframalpha.com/input?i=sin%28%282*acos%28exp%28-i+alpha%29+*+B%2F2%29%29%2F2%29)
            // let den2 = math.sqrt(math.subtract(1, math.complex(math.multiply(1/4, math.exp(2) as number, e_ia, math.trace(O)/2) as Complex)) as Complex)
            rotVect.push(math.divide(num, den) as number);
        }
        
        if (math.isZero(rotVect[0]) && 
            math.isZero(rotVect[1]) && 
            math.isZero(rotVect[2])){
            return null;
        }
        return rotVect as [number, number, number];
    }

}
/**
 * Represents the path traced by a quantum state under gate application on the Bloch sphere.
 * Used for visualizing how quantum gates move states around the Bloch sphere.
 * 
 * @class GatePath
 * @example
 * // Create a path for a π/2 rotation around the X-axis starting from |0⟩
 * const xRotPath = new GatePath([0, 0, 1], [1, 0, 0], Math.PI/2);
 */
export class GatePath {
    /** Starting point of the path on the Bloch sphere */
    startingPoint: [number, number, number];
    /** Rotation axis for the gate operation */
    axis: [number, number, number];
    /** Rotation angle in radians */
    angle: number;
    
    /**
     * Creates a new GatePath instance
     * @param {[number, number, number]} startingPoint - Initial position on Bloch sphere [x, y, z]
     * @param {[number, number, number]} axis - Rotation axis [x, y, z]
     * @param {number} angle - Rotation angle in radians
     */
    constructor(startingPoint: [number, number, number], axis: [number, number, number], angle: number){
        this.startingPoint = startingPoint;
        this.axis = axis;
        this.angle = angle;
    }
}