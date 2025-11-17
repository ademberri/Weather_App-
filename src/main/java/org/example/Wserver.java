package org.example;

import org.glassfish.tyrus.server.Server;

public class Wserver {
    public static Server server = new Server("localhost",8080,"/ws",null,Wendpoint.class);

    public static void main(String[] args){
        try {
            server.start();
            System.out.println("Server Started");
            new Wthread().start();
            Thread.currentThread().join();

        }catch (Exception e){
            e.printStackTrace();
        }
        finally{
            server.stop();
        }
    }
}
