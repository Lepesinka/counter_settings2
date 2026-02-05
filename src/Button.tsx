import styled from 'styled-components'

type PropsType = {
    disabled?:boolean
    title:string,
    onClick:()=>void
}


export const Button = (props:PropsType) => {
console.log(props.disabled);

    return (

        <StyledButton onClick={props.onClick} disabled= {props.disabled}>
            {props.title}
        </StyledButton>
    )
} 

const StyledButton= styled.button`
        opacity:   ${ props => props.disabled? 0.5 : 1};
        width: 86px;
        height: 36px;
        display: inline-block;        
        background-color: #87CEEB;       
        border-top-right-radius: 10px;
        border-top-left-radius: 10px;
        border-bottom-left-radius: 10px;
        border-bottom-right-radius: 10px;
`       


export{}