import React from 'react';
import styled from 'styled-components';

const LoginContainer = styled.div`
    background: white;
    padding: 2rem;
    border-radius: 8px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    width: 300px;

    & > h2 {
        text-align: center;
        margin-bottom: 1.5rem;
    }

    & > input {
        width: 100%;
        padding: 0.75rem;
        margin: 0.5rem 0 1rem 0;
        border: 1px solid #ccc;
        border-radius: 4px;
    }

    & button {
        width: 100%;
        padding: 0.75rem;
        background-color: #4caf50;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-size: 1rem;

        &:hover {
            background-color: #45a049;
        }
    }
`;

export default () => {
    return (
        <LoginContainer>
            <h2>로그인</h2>
            <form action="/login" method="POST">
                <input type="text" name="username" placeholder="아이디" required />
                <input type="password" name="password" placeholder="비밀번호" required />
                <button type="submit">로그인</button>
            </form>
        </LoginContainer>
    );
};
