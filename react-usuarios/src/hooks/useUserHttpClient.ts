import React, { useRef } from "react";
import { UserHttpClientHookInterface } from "../interface/hooks/user_http_client_hook_interface";
import { UserInterface, UsersPaginated } from "../interface/user";
import useHttpClient from "./useHttpClient";
import { ApiException } from "../adapters/api/errors/api_exception";

export const useUserHttpClient = (): UserHttpClientHookInterface => {
    const { get, post, delete: deleteApi } = useHttpClient()

    const abortControllerRef = useRef<AbortController | null>(null);
    const getCallback = React.useCallback(get, [get])
    const postCallback = React.useCallback(post, [post])
    const deleteCallback = React.useCallback(deleteApi, [deleteApi])
    
    const getAllUsers: UserHttpClientHookInterface['getAllUsers'] = React.useCallback(() => {
        return getCallback<UserInterface[]>('/users').then((res) => res.data)
    }, [getCallback])

    const getUsersPaginated: UserHttpClientHookInterface['getUsersPaginated'] = React.useCallback(({ page, limit, search, sort, order }) => {
        return new Promise<UsersPaginated>((resolve, reject) => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
            if (!page || !limit) {
                return reject(new Error('No se han recibido los parámetros de paginación'))
            }
            const controller = new AbortController()
            abortControllerRef.current = controller
            getCallback<UserInterface[]>(`/users`, {
                _page: page.toString(),
                _limit: limit.toString(),
                q: search,
                _sort: sort,
                _order: order
            }, controller.signal).then((res) => {
                const totalCount = res.headers['x-total-count']
                if (typeof totalCount !== 'string' || !totalCount) {
                    return reject(new Error('Error al recibir el total de usuarios'))
                }
                return resolve({
                    users: res.data,
                    total: parseInt(totalCount)
                })
            }).catch((error) => {
                if (error instanceof ApiException) return reject(error)
                return reject(new Error('Error en paginación'))
            })
        })
    }, [getCallback])

    const createUser: UserHttpClientHookInterface['createUser'] = React.useCallback((user) => {
        return postCallback<UserInterface>('/users', user).then((res) => res.data)
    }, [postCallback])

    const deleteUser: UserHttpClientHookInterface['deleteUser'] = React.useCallback((user) => {
        return deleteCallback<UserInterface>(`/users/${user.id.toString()}`).then((res) => res.data)
    }, [deleteCallback])

    return {
        getAllUsers,
        getUsersPaginated,
        createUser,
        deleteUser
    }
}